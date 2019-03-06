var gulp = require('gulp');
var clean = require('gulp-clean');
var notify = require('gulp-notify');
var source = require('vinyl-source-stream');
var buffer = require('vinyl-buffer');
var glob = require('glob');
var _ = require('lodash');
var browserify = require('browserify');
var browserifyCss = require('browserify-css');
var babelify = require('babelify');
var rename = require('gulp-rename');
var templateCache = require('gulp-angular-templatecache');
var uglify = require('gulp-uglify');
var pump = require('pump');
var colors = require('ansi-colors');
var log = require('fancy-log');
var child = require('child_process');
var path = require('path');
var fs = require('fs-extra');
var karma = require('karma');
var cssnano = require('gulp-cssnano');
var cachebust = require('gulp-cache-bust');
var exec = require('gulp-exec');

function CaughtError(msg) {
  Error.call(this);
  // By default, V8 limits the stack trace size to 10 frames.
  Error.stackTraceLimit = 0;
  // Customizing stack traces
  Error.prepareStackTrace = function(err, stack) {
    return colors.black.bgYellow.bold(msg);
  };
  Error.captureStackTrace(this, arguments.callee);
  this.message = msg;
  this.name = 'CaughtError';
}

CaughtError.prototype.__proto__ = Error.prototype;

// Where our files are located
var viewFiles = 'app/js/angularjs/**/*.html';

var interceptErrors = function(error) {
  var args = Array.prototype.slice.call(arguments);
  // Send error to notification center with gulp-notify
  notify
    .onError({
      title: 'Error',
      message: '<%= error.message %>'
    })
    .apply(this, args);

  // Keep gulp from hanging on this task
  this.emit('end');
};

gulp.task('apacheDown', function(cb) {
  child.exec('sudo systemctl stop httpd.service', function(
    err,
    stdout,
    stderr
  ) {
    if (stdout) console.log(stdout);
    if (err) return cb(err);
    cb();
  });
});

gulp.task('apacheUp', function(cb) {
  child.exec('sudo systemctl start httpd.service', function(
    err,
    stdout,
    stderr
  ) {
    if (stdout) console.log(stdout);
    if (err) return cb(err);
    cb();
  });
});

gulp.task('cleanBuildDev', function() {
  return gulp.src('build_dev/*', { read: false }).pipe(clean());
});

gulp.task('cleanDev', function() {
  return gulp.src('dev/*', { read: false }).pipe(clean());
});

gulp.task('cleanDist', function() {
  return gulp.src('dist/*', { read: false }).pipe(clean());
});

gulp.task('jekyllDev', function(cb) {
  const jekyll = child.spawn('jekyll', [
    'build',
    '--config',
    '_config.yml,_config.build.yml',
    '--source',
    'app',
    '--destination',
    'dev'
  ]);

  const jekyllLogger = buffer => {
    buffer
      .toString()
      .split(/\n/)
      .forEach(message => log('Jekyll: ' + message));
  };

  jekyll.stdout.on('data', jekyllLogger);
  jekyll.stderr.on('data', jekyllLogger);
  jekyll.on('exit', function(code) {
    cb(code === 0 ? null : 'ERROR: Jekyll process exited with code: ' + code);
  });
});

gulp.task('dev2dist', function() {
  return gulp
    .src(['dev/**/*'], { base: 'dev' })
    .on('error', interceptErrors)
    .pipe(gulp.dest('dist'));
});

gulp.task('copyAdmDev', function() {
  return gulp
    .src(
      [
        'app/cpan/**/*',
        'app/img/**/*',
        'app/fonts/**/*',
        'app/json/**/*',
        'app/lib/**/*',
        'app/cgi-bin/**/*',
        'app/partial/**/*'
      ],
      { base: 'app' }
    )
    .on('error', interceptErrors)
    .pipe(gulp.dest('dev'));
});

gulp.task('jsCopyDev', function() {
  return gulp
    .src(['app/js/html5shiv.js'], { base: 'app' })
    .on('error', interceptErrors)
    .pipe(gulp.dest('dev'));
});

gulp.task('views', function() {
  return gulp
    .src(viewFiles)
    .pipe(
      templateCache({
        standalone: true,
        transformUrl: function(url) {
          return url.replace('/', '');
        }
      })
    )
    .on('error', interceptErrors)
    .pipe(rename('app.templates.js'))
    .pipe(gulp.dest('./app/js/angularjs/config/'));
});

gulp.task('browserify', function(cb) {
  if (fs.existsSync('./dev/css')) {
    fs.removeSync('./dev/css');
  }
  fs.mkdirSync('./dev/css');
  const jsRE = new RegExp('./app/js/angularjs/(.+.js)');
  const cssRE = new RegExp('app');
  glob('./app/js/angularjs/*-bf.js', {}, function(err, files) {
    _.forEach(files, function(file) {
      log('Browserify: ' + file);

      let newFile = file.replace(jsRE, '$1');
      browserify(file, { debug: true })
        .transform(browserifyCss, {
          autoInject: false,
          rootDir: 'app',
          processRelativeUrl: function(relativeUrl) {
            var stripQueryStringAndHashFromPath = function(url) {
              return url.split('?')[0].split('#')[0];
            };
            var rootDir = path.resolve(process.cwd(), 'dev');
            var relativePath = stripQueryStringAndHashFromPath(relativeUrl);
            var queryStringAndHash = relativeUrl.substring(relativePath.length);
            var prefix = '../node_modules/';
            if (_.startsWith(relativePath, prefix)) {
              var vendorPath =
                '/vendor/' + relativePath.substring(prefix.length);
              var source = path.join(rootDir, relativePath);
              var target = path.join(rootDir, vendorPath);
              if (fs.existsSync(target)) {
                return vendorPath + queryStringAndHash;
              }
              log(
                'Copying file from ' +
                  JSON.stringify(source) +
                  ' to ' +
                  JSON.stringify(target)
              );
              fs.copySync(source, target);

              // Returns a new path string with original query string and hash fragments
              return vendorPath + queryStringAndHash;
            }

            return relativeUrl;
          },
          onFlush: function(options, done) {
            let newCss = options.filename.replace(cssRE, 'dev');
            fs.appendFileSync(newCss, options.data);
            // Do not embed CSS into a JavaScript bundle
            done(null);
          }
        })
        .transform(babelify, {
          presets: ['@babel/preset-env'],
          plugins: ['angularjs-annotate']
        })
        .bundle()
        .on('error', interceptErrors)
        .pipe(source(newFile))
        .pipe(buffer())
        .pipe(gulp.dest('./dev/js'));
    });
  });
  cb();
});

gulp.task('jsTest', function(cb) {
  child.exec('xvfb-run karma start', function(err, stdout) {
    var karmaRE = new RegExp('TOTAL:\\s\\d+\\sFAILED');
    var karmaMatch = karmaRE.exec(stdout);
    var xvfbRE = new RegExp('/usr/bin/xvfb-run:.+No\\ssuch\\sprocess');
    var xvfbMatch = xvfbRE.exec(err);
    if (err && !xvfbMatch) {
      log(err);
      cb(new CaughtError('ERROR with xvfb process ↑'));
    } else {
      if (karmaMatch) {
        log(stdout);
        cb(new CaughtError('See error(s) above ↑'));
      } else {
        cb();
      }
    }
  });
});

gulp.task('wc', function() {
  var options = {
    continueOnError: false, // default = false, true means don't emit error event
    pipeStdout: false // default = false, true means stdout is written to file.contents
  };
  var reportOptions = {
    err: true, // default = true, false means don't write err
    stderr: true, // default = true, false means don't write stderr
    stdout: true // default = true, false means don't write stdout
  };
  return gulp
    .src(['app/lib/perl5/**/*.t'], { base: 'app' })
    .pipe(exec('prove <%= file.path %>', options))
    .on('error', interceptErrors);
});

gulp.task('uglifyJS', function(cb) {
  pump(
    [
      gulp.src(['dist/js/*.js'], { base: 'dist' }),
      //sourcemaps.init(),
      uglify(),
      //sourcemaps.write('.'),
      gulp.dest('dist')
    ],
    cb
  );
});

gulp.task('uglifyCSS', function(cb) {
  pump(
    [
      gulp.src(['dist/css/*.css'], { base: 'dist' }),
      //sourcemaps.init(),
      cssnano(),
      //sourcemaps.write('.'),
      gulp.dest('dist')
    ],
    cb
  );
});

gulp.task('cacheBust', function(cb) {
  pump(
    [
      gulp.src(['dist/**/*.html'], { base: 'dist' }),
      cachebust({
        type: 'timestamp'
      }),
      gulp.dest('dist')
    ],
    cb
  );
});

gulp.task(
  'build-dev-no-test',
  gulp.series(
    'apacheDown',
    'cleanDev',
    'jekyllDev',
    gulp.parallel('copyAdmDev', gulp.series('views', 'browserify')),
    'jsCopyDev',
    'apacheUp'
  )
);

gulp.task(
  'build-dev',
  gulp.series(
    'apacheDown',
    'cleanDev',
    gulp.parallel('jekyllDev', 'jsTest'),
    gulp.parallel('copyAdmDev', gulp.series('views', 'browserify')),
    'jsCopyDev',
    'apacheUp'
  )
);

gulp.task(
  'build-dist',
  gulp.series(
    'apacheDown',
    'cleanDev',
    'jekyllDev',
    gulp.parallel('copyAdmDev', gulp.series('views', 'browserify')),
    'jsCopyDev',
    'cleanDist',
    'dev2dist',
    gulp.parallel('uglifyJS', 'uglifyCSS', 'cacheBust'),
    'apacheUp'
  )
);
