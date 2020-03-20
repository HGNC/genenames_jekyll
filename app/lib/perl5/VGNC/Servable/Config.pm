package VGNC::Servable::Config;

$VGNC::Servable::Config = {
  'localhost.localdomain' => {
    'solr' => {
      'host' => 'http://ves-hx-d6.ebi.ac.uk',
      'port' =>  8080,
      'db_suffix' => '-dev'
    },
    'db'             => {
      'host'   => 'mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433
    }
  },
  'genenames-vgnc-dev' => {
    'solr' => {
      'host' => 'http://solr',
      'port' =>  8983,
      'db_suffix' => '-vgnc-dev',
    },
    'db'             => {
      'host'   => 'hgncdb',
      'user'   => 'root',
      'passwd' => 'root',
      'port'   => 3306,
      'schema_type' => 'VGNC::DB::Schema'			
    }
  },
  'ves-hx-bd.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://ves-oy-d6.ebi.ac.uk',
      'port' =>  8080,
      'db_suffix' => '-vgnc-dev'
    },
    'db'             => {
      'host'   => 'mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'    
    }
  },
  'ves-hx-d5.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://ves-oy-d6.ebi.ac.uk',
      'port' =>  8080,
      'db_suffix' => '-vgnc-dev'
    },
    'db'             => {
      'host'   => 'mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  'ves-hx-d4.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://ves-oy-d6.ebi.ac.uk',
      'port' =>  8080,
      'db_suffix' => '-vgnc-dev'
    },
    'db'             => {
      'host'   => 'mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  'ves-oy-d4.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://ves-oy-d6.ebi.ac.uk',
      'port' =>  8080,
      'db_suffix' => '-vgnc-dev'
    },
    'db'             => {
      'host'   => 'fb1-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  'ves-oy-d5.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://ves-oy-d6.ebi.ac.uk',
      'port' =>  8080,
      'db_suffix' => '-vgnc-dev'
    },
    'db'             => {
      'host'   => 'fb1-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  'ves-pg-d4.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://ves-pg-d6.ebi.ac.uk',
      'port' =>  8080,
      'db_suffix' => '-vgnc-dev'
    },
    'db'             => {
      'host'   => 'pg-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  'ves-pg-d5.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://ves-pg-d6.ebi.ac.uk',
      'port' =>  8080,
      'db_suffix' => '-vgnc-dev'
    },
    'db'             => {
      'host'   => 'pg-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  }
};

1;
__END__
