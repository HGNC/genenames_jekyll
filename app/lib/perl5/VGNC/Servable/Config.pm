package VGNC::Servable::Config;

$VGNC::Servable::Config = {
  'localhost.localdomain' => {
    'solr' => {
      'host' => 'http://ves-hx-d6.ebi.ac.uk',
      'port' =>  8986,
      'db_prefix' => 'vgnc_'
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
      'host' => 'http://ves-hx-d6.ebi.ac.uk',
      'port' =>  8986,
      'db_prefix' => 'vgnc_',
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
      'host' => 'http://ves-hx-d6.ebi.ac.uk',
      'port' =>  8986,
      'db_prefix' => 'vgnc_'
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
      'host' => 'http://ves-hx-d6.ebi.ac.uk',
      'port' =>  8986,
      'db_prefix' => 'vgnc_'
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
      'host' => 'http://ves-hx-d6.ebi.ac.uk',
      'port' =>  8986,
      'db_prefix' => 'vgnc_'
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
      'port' =>  8983,
      'db_prefix' => 'vgnc_'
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
      'port' =>  8983,
      'db_prefix' => 'vgnc_'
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
      'port' =>  8983,
      'db_prefix' => 'vgnc_'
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
      'port' =>  8983,
      'db_prefix' => 'vgnc_'
    },
    'db'             => {
      'host'   => 'pg-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  # ves-hx-bd
  'wp-np2-7a.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://ves-hx-d6.ebi.ac.uk',
      'port' => 8986,
      'db_prefix' => 'vgnc_'
    },
    'db'             => {
      'host'   => 'mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'
    }
  },
  # ves-hx-d4
  'wp-np2-6b.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://ves-hx-d6.ebi.ac.uk',
      'port' =>  8986,
      'db_prefix' => 'vgnc_'
    },
    'db'             => {
      'host'   => 'mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  # ves-hx-d5
  'wp-np2-6f.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://wp-p2m-66.ebi.ac.uk',
      'port' =>  8983,
      'db_prefix' => 'vgnc_'
    },
    'db'             => {
      'host'   => 'fb1-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  # ves-oy-d4
  'wp-p2m-6e.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://wp-p2m-66.ebi.ac.uk',
      'port' =>  8983,
      'db_prefix' => 'vgnc_'
    },
    'db'             => {
      'host'   => 'fb1-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  # ves-oy-d5
  'wp-p2m-6d.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://wp-p2m-66.ebi.ac.uk',
      'port' =>  8983,
      'db_prefix' => 'vgnc_'
    },
    'db'             => {
      'host'   => 'fb1-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  # ves-pg-d4
  'wp-p1m2-6e.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://wp-p1m2-66.ebi.ac.uk',
      'port' =>  8983,
      'db_prefix' => 'vgnc_'
    },
    'db'             => {
      'host'   => 'pg-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  # ves-pg-d5
  'wp-p1m2-6d.ebi.ac.uk' => {
    'solr' => {
      'host' => 'http://wp-p1m2-66.ebi.ac.uk',
      'port' =>  8983,
      'db_prefix' => 'vgnc_'
    },
    'db'             => {
      'host'   => 'pg-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },
  'genenames-dev' => {
    'solr' => {
      'host' => 'http://wp-p1m2-66.ebi.ac.uk',
      'port' =>  8983,
      'db_prefix' => 'vgnc_'
    },
    'db'             => {
      'host'   => 'pg-mysql-hgnc-rel.ebi.ac.uk',
      'user'   => 'admin',
      'passwd' => 'grtUDX51',
      'port'   => 4433,
      'schema_type' => 'VGNC::DB::Schema'  
    }
  },

};

1;
__END__
