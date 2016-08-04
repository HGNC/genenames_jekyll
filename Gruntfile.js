// Generated on 2015-02-12 using generator-jekyllrb 1.4.1
'use strict';

// Directory reference:
//   css: css
//   javascript: js
//   images: img
//   fonts: fonts

module.exports = function (grunt) {
  // Show elapsed time after tasks run
  //require('time-grunt')(grunt);

  grunt.initConfig({
    // Configurable paths
    yeoman: {
      app: 'app',
      dist: 'dist',
      dev: 'dev',
      buildDev: 'build_dev',
      buildDist: 'build_dist'
    },
    clean: {
      dist: {
        files: [{
          dot: true,
          src: [
            '<%= yeoman.buildDist %>',
            '<%= yeoman.dist %>/*',
            // Running Jekyll also cleans the target directory.  Exclude any
            // non-standard `keep_files` here (e.g., the generated files
            // directory from Jekyll Picture Tag).
            '!<%= yeoman.dist %>/.git*',
            '!<%= yeoman.dist %>/cpan',
            '!<%= yeoman.dist %>/fonts',
            '!<%= yeoman.dist %>/lib',
            '!<%= yeoman.dist %>/cgi-bin',
            '!<%= yeoman.dist %>/partial',
            '!<%= yeoman.dist %>/json'
          ]
        }]
      },
      dev: {
        files: [{
          dot: true,
          src: [
            '<%= yeoman.buildDev %>',
            '<%= yeoman.dev %>/*',
            '!<%= yeoman.dev %>/json',
            '!<%= yeoman.dev %>/js',
            '!<%= yeoman.dev %>/fonts',
            '!<%= yeoman.dev %>/css',
            '!<%= yeoman.dev %>/_bower_components',
            '!<%= yeoman.dev %>/cpan',
            '!<%= yeoman.dev %>/lib',
            '!<%= yeoman.dev %>/cgi-bin',
            '!<%= yeoman.dev %>/partial'
          ]
        }]
      },
      admDev: {
        files: [{
          dot: true,
          src: [
            '<%= yeoman.buildDev %>/*',
            '<%= yeoman.dev %>/*',
            '<%= yeoman.dev %>/cpan'
            //'!<%= yeoman.dev %>/_bower_components'
            // Running Jekyll also cleans the target directory.  Exclude any
            // non-standard `keep_files` here (e.g., the generated files
            // directory from Jekyll Picture Tag).
          ]
        }]
      },
      admDist: {
        files: [{
          dot: true,
          src: [
            '<%= yeoman.dist %>/*',
            '<%= yeoman.buildDist %>/*',
            // Running Jekyll also cleans the target directory.  Exclude any
            // non-standard `keep_files` here (e.g., the generated files
            // directory from Jekyll Picture Tag).
            '!<%= yeoman.dist %>/.git*'
          ]
        }]
      },
      server: [
        '.tmp',
        '.jekyll'
      ]
    },
    jekyll: {
      options: {
        config: '_config.yml,_config.build.yml',
        src: '<%= yeoman.app %>'
      },
      dist: {
        options: {
          dest: '<%= yeoman.buildDist %>',
        }
      },
      dev: {
        options: {
          dest: '<%= yeoman.buildDev %>',
        }
      },
      check: {
        options: {
          doctor: false//true
        }
      }
    },
    useminPrepare: {
      options: {
        dest: '<%= yeoman.dist %>'
      },
      html: '<%= yeoman.dist %>/**/*.html'
    },
    usemin: {
      html: ['<%= yeoman.dist %>/**/*.html'],
      css: ['<%= yeoman.dist %>/css/*.css'],
      js: ['<%= yeoman.dist %>/js/*.js'],
      options: {
        assetsDirs: ['<%= yeoman.dist %>', '<%= yeoman.dist %>/img', '<%= yeoman.dist %>/json'],
        patterns: {
          js: [
            [/(img\/.*?\.(?:gif|jpeg|jpg|png|webp|svg))/gm, 'Update the JS to reference our revved images']
          ]
        }
      }
    },
    htmlmin: {
      dist: {
        options: {
          collapseWhitespace: true,
          collapseBooleanAttributes: true,
          removeAttributeQuotes: true,
          removeRedundantAttributes: true
        },
        files: [{
          expand: true,
          cwd: '<%= yeoman.dist %>',
          src: '**/*.html',
          dest: '<%= yeoman.dist %>'
        }]
      }
    },
    // Usemin adds files to concat
    concat: {},
    // Usemin adds files to uglify
    uglify: {
      options: {
        mangle: false
      }
    },
    // Usemin adds files to cssmin
    cssmin: {
      dist: {
        options: {
          check: 'gzip'
        }
      }
    },
    imagemin: {
      dist: {
        options: {
          progressive: true
        },
        files: [{
          expand: true,
          cwd: '<%= yeoman.dist %>',
          src: '**/*.{jpg,jpeg,png}',
          dest: '<%= yeoman.dist %>'
        }]
      }
    },
    copy: {
      dist: {
        files: [{
          expand: true,
          dot: true,
          cwd: '<%= yeoman.app %>',
          src: [
            // Jekyll processes and moves HTML and text files.
            // Usemin moves CSS and javascript inside of Usemin blocks.
            // Copy moves asset files and directories.
            'img/**/*',
            // Like Jekyll, exclude files & folders prefixed with an underscore.
            '!**/_*{,/**}'
            // Explicitly add any files your site needs for distribution here.
            //'_bower_components/jquery/jquery.min.js',
            //'favicon.ico',
            //'apple-touch*.png'
          ],
          dest: '<%= yeoman.dist %>'
        },
        {
          expand: true,
          dot: true,
          cwd: '<%= yeoman.buildDist %>',
          src: [
            '**/*',
          ],
          dest: '<%= yeoman.dist %>'
        }]
      },
      dev: {
        files: [{
          expand: true,
          dot: true,
          cwd: '<%= yeoman.app %>',
          src: [
            'img/**/*',
            'partial/**/*'
          ],
          dest: '<%= yeoman.dev %>'
        },
        {
          expand: true,
          dot: true,
          cwd: '<%= yeoman.buildDev %>',
          src: [
            '**/*'
          ],
          dest: '<%= yeoman.dev %>'
        }]
      },
      admDev: {
        files: [{
          expand: true,
          dot: true,
          cwd: '<%= yeoman.app %>',
          src: [
            'cpan/**/*',
            '_bower_components/**/*',
            'img/**/*',
            'fonts/**/*',
            'json/**/*',
            'css/**/*',
            'js/**/*',
            'lib/**/*',
            'cgi-bin/**/*',
            'partial/**/*'
          ],
          dest: '<%= yeoman.dev %>'
        },
        {
          expand: true,
          dot: true,
          cwd: '<%= yeoman.buildDev %>',
          src: [
            '**/*'
          ],
          dest: '<%= yeoman.dev %>'
        }]
      },
      admDist: {
        files: [{
          expand: true,
          dot: true,
          cwd: '<%= yeoman.app %>',
          src: [
            // Jekyll processes and moves HTML and text files.
            // Usemin moves CSS and javascript inside of Usemin blocks.
            // Copy moves asset files and directories.
            'img/**/*',
            'fonts/**/*',
            'json/**/*',
            'lib/**/*',
            'cgi-bin/**/*',
            'partial/**/*',
            // Like Jekyll, exclude files & folders prefixed with an underscore.
            '!**/_*{,/**}'
            // Explicitly add any files your site needs for distribution here.
            //'_bower_components/jquery/jquery.min.js',
            //'favicon.ico',
            //'apple-touch*.png'
          ],
          dest: '<%= yeoman.dist %>'
        },
        {
          expand: true,
          dot: true,
          cwd: '<%= yeoman.app %>/_bower_components/bootstrap/dist',
          src: [
            'fonts/**/*',
          ],
          dest: '<%= yeoman.dist %>'
        },
        {
          expand: true,
          dot: true,
          cwd: '<%= yeoman.app %>/_bower_components/font-awesome',
          src: [
            'fonts/**/*',
          ],
          dest: '<%= yeoman.dist %>'
        },
        {
          expand: true,
          dot: true,
          cwd: '<%= yeoman.app %>',
          src: [
            'cpan/**/*'
          ],
          dest: '<%= yeoman.dist %>'
        },
        {
          expand: true,
          dot: true,
          cwd: '<%= yeoman.buildDist %>',
          src: [
            '**/*'
          ],
          dest: '<%= yeoman.dist %>'
        }]
      }
    },
    filerev: {
      options: {
        length: 4
      },
      dist: {
        files: [{
          src: [
            '<%= yeoman.dist %>/js/**/*.js',
            '<%= yeoman.dist %>/css/**/*.css',
            '<%= yeoman.dist %>/img/**/*.{gif,jpg,jpeg,png,svg,webp}',
            '<%= yeoman.dist %>/fonts/**/*.{eot*,otf,svg,ttf,woff}'
          ]
        }]
      }
    },
    jshint: {
      options: {
        jshintrc: '.jshintrc',
        reporter: require('jshint-stylish')
      },
      all: [
        'Gruntfile.js',
        '<%= yeoman.app %>/js/**/*.js',
        'test/spec/**/*.js',
        '!<%= yeoman.app %>/js/hgnc/iHAG.js',
        '!<%= yeoman.app %>/js/hgnc/pfam-dom-draw.js',
        '!<%= yeoman.app %>/js/raphael.js',
        '!<%= yeoman.app %>/js/jquery.cookiebar.js'
      ]
    },
    csslint: {
      options: {
        csslintrc: '.csslintrc'
      },
      check: {
        src: [
          '<%= yeoman.app %>/css/**/*.css',
          '!<%= yeoman.app %>/css/984-24-col-fluid.css',
          '!<%= yeoman.app %>/css/drupal.css',
          '!<%= yeoman.app %>/css/drupal_print.css',
          '!<%= yeoman.app %>/css/ie.css',
          '!<%= yeoman.app %>/css/firefox.css'
        ]
      }
    },
    shell: {
      apacheDown: {
        command: 'sudo /etc/init.d/httpd stop'
      },
      apacheUp: {
        command: 'sudo /etc/init.d/httpd start'
      }
    },
    gitpull: {
      app: {
        options: {
          cwd: '<%= yeoman.app %>',
          verbose: true
        }
      },
      dist: {
        options: {
          cwd: '<%= yeoman.dist %>',
          verbose: true
        }
      }
    },
    gitadd: {
      app: {
        options:  {
          cwd: '<%= yeoman.app %>',
          verbose: true
        },
        files: [
          {
            src: '*',
            cwd: '<%= yeoman.app %>'
          }
        ]
      },
      dist: {
        options:  {
          cwd: '<%= yeoman.dist %>',
          verbose: true
        },
        files: [
          {
            src: '*',
            cwd: '<%= yeoman.dist %>'
          }
        ]
      }
    },
    gitcommit: {
      app: {
        options: {
          cwd: '<%= yeoman.app %>',
          allowEmpty: false
        },
        files: [
          {
            src: '*',
            cwd: '<%= yeoman.app %>'
          }
        ]
      },
      dist: {
        options: {
          cwd: '<%= yeoman.dist %>',
          allowEmpty: false
        },
        files: [
          {
            src: '*',
            cwd: '<%= yeoman.dist %>'
          }
        ]
      }
    },
    gitpush: {
      app: {
        options: {
          cwd: '<%= yeoman.app %>',
          verbose: true
        }
      },
      dist: {
        options: {
          cwd: '<%= yeoman.dist %>',
          verbose: true
        }
      }
    }
  });
  
  var previousForceState = grunt.option('force');
  
  grunt.registerTask('force', function(set){
    if (set === 'on') {
      grunt.option('force', true);
    }
    else if (set === 'off') {
      grunt.option('force', false);
    }
    else if (set === 'restore') {
      grunt.option('force', previousForceState);
    }
  });

  grunt.registerTask('check', [], function(){
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks('grunt-jekyll');
    grunt.loadNpmTasks('grunt-concurrent');
    grunt.loadNpmTasks('grunt-contrib-copy');
    grunt.loadNpmTasks('grunt-contrib-jshint');
    grunt.loadNpmTasks('grunt-contrib-csslint');
    grunt.task.run(
      'clean:server',
      'jekyll:check',
      'jshint:all',
      'csslint:check'
    );
  });
    
  grunt.registerTask('adm-dev', [], function(){
    grunt.loadNpmTasks('grunt-shell');
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks('grunt-jekyll');
    grunt.loadNpmTasks('grunt-concurrent');
    grunt.loadNpmTasks('grunt-contrib-copy');
    grunt.loadNpmTasks('grunt-newer');
    grunt.loadNpmTasks('grunt-git');
    grunt.task.run(
      'shell:apacheDown',
      'clean:admDev',
      'jekyll:dev',
      'copy:admDev',
      'shell:apacheUp'
    );
  });

  grunt.registerTask('adm-dist', [], function(){
    grunt.loadNpmTasks('grunt-shell');
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks('grunt-jekyll');
    grunt.loadNpmTasks('grunt-contrib-copy');
    grunt.loadNpmTasks('grunt-contrib-concat');
    grunt.loadNpmTasks('grunt-contrib-csslint');
    grunt.loadNpmTasks('grunt-contrib-cssmin');
    grunt.loadNpmTasks('grunt-contrib-htmlmin');
    grunt.loadNpmTasks('grunt-contrib-imagemin');
    grunt.loadNpmTasks('grunt-contrib-jshint');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-filerev');
    grunt.loadNpmTasks('grunt-usemin');
    grunt.loadNpmTasks('grunt-git');
    grunt.task.run(
      'shell:apacheDown',
      'clean:admDist',
      // Jekyll cleans files from the target directory, so must run first
      'jekyll:dist',
      'copy:admDist',
      'useminPrepare',
      'concat',
      'cssmin',
      'uglify',
      'imagemin',
      'filerev',
      'usemin',
      'htmlmin',
      'gitadd:dist',
      'force:on',
      'gitcommit:dist',
      'force:off',
      'gitpush:dist',
      'shell:apacheUp'
    );
  });

  grunt.registerTask('dev', [], function(){
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks('grunt-jekyll');
    grunt.loadNpmTasks('grunt-concurrent');
    grunt.loadNpmTasks('grunt-contrib-copy');
    grunt.loadNpmTasks('grunt-newer');
    grunt.loadNpmTasks('grunt-git');
    grunt.task.run(
      'gitadd:app',
      'force:on',
      'gitcommit:app',
      'force:off',
      'gitpush:app',
      'clean:dev',
      'jekyll:dev',
      'copy:dev'
    );
  });

  grunt.registerTask('build', [], function(){
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks('grunt-jekyll');
    grunt.loadNpmTasks('grunt-contrib-copy');
    grunt.loadNpmTasks('grunt-contrib-concat');
    grunt.loadNpmTasks('grunt-contrib-csslint');
    grunt.loadNpmTasks('grunt-contrib-cssmin');
    grunt.loadNpmTasks('grunt-contrib-htmlmin');
    grunt.loadNpmTasks('grunt-contrib-imagemin');
    grunt.loadNpmTasks('grunt-contrib-jshint');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-filerev');
    grunt.loadNpmTasks('grunt-usemin');
    grunt.loadNpmTasks('grunt-git');
    grunt.task.run(
      'clean:dist',
      // Jekyll cleans files from the target directory, so must run first
      'jekyll:dist',
      'copy:dist',
      'useminPrepare',
      'concat',
      'cssmin',
      'uglify',
      'imagemin',
      'filerev',
      'usemin',
      'htmlmin',
      'gitadd:dist',
      'force:on',
      'gitcommit:dist',
      'force:off',
      'gitpush:dist'
    );
  });

  grunt.registerTask('default', [
    'check',
    'build'
  ]);
};