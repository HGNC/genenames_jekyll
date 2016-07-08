/*global angular:false */

angular.module('hgnc.customDownloads').constant('formFields', {
  CHROMOSOMES: {
    HUMAN: [
      '1',  '2',  '3',  '4',
      '5',  '6',  '7',  '8',
      '9',  '10', '11', '12',
      '13', '14', '15', '16',
      '17', '18', '19', '20',
      '21', '22', 'X',  'Y',
      'reserved loci',
      'mitochondrial',
      'pseudoautosomal'
    ]
  },
  STATUSES: [
    {name: 'Approved',                   value: 'approved'},
    {name: 'Entry and symbol withdrawn', value: 'withdrawn'}
  ],
  ATTRIBUTES: {
    HGNC: [
      {name: 'HGNC ID',                   value: 'gd_hgnc_id'},
      {name: 'Approved symbol',           value: 'gd_app_sym'},
      {name: 'Approved name',             value: 'gd_app_name'},
      {name: 'Status',                    value: 'gd_status'},
      {name: 'Locus type',                value: 'gd_locus_type'},
      {name: 'Locus group',               value: 'gd_locus_group'},
      {name: 'Previous symbols',          value: 'gd_prev_sym'},
      {name: 'Previous name',             value: 'gd_prev_name'},
      {name: 'Synonyms',                  value: 'gd_aliases'},
      {name: 'Name synonyms',             value: 'gd_name_aliases'},
      {name: 'Chromosome',                value: 'gd_pub_chrom_map'},
      {name: 'Date approved',             value: 'gd_date2app_or_res'},
      {name: 'Date modified',             value: 'gd_date_mod'},
      {name: 'Date symbol changed',       value: 'gd_date_sym_change'},
      {name: 'Date name changed',         value: 'gd_date_name_change'},
      {name: 'Accession numbers',         value: 'gd_pub_acc_ids'},
      {name: 'Enzyme IDs',                value: 'gd_enz_ids'},
      {name: 'NCBI Gene ID',              value: 'gd_pub_eg_id'},
      {name: 'Ensembl gene ID',           value: 'gd_pub_ensembl_id'},
      {name: 'Mouse genome database ID',  value: 'gd_mgd_id'},
      {name: 'Specialist database links', value: 'gd_other_ids'},
      {name: 'Specialist database IDs',   value: 'gd_other_ids_list'},
      {name: 'Pubmed IDs',                value: 'gd_pubmed_ids'},
      {name: 'RefSeq IDs',                value: 'gd_pub_refseq_ids'},
      {name: 'Gene family ID',            value: 'family.id'},
      {name: 'Gene family name',          value: 'family.name'},  
      {name: 'CCDS IDs',                  value: 'gd_ccds_ids'},
      {name: 'Vega IDs',                  value: 'gd_vega_ids'},
      {name: 'Locus specific databases',  value: 'gd_lsdb_links'}
    ],
    EXTERNAL: [
      {name: 'NCBI Gene ID',             source: 'NCBI',    value: 'md_eg_id'},
      {name: 'OMIM ID',                  source: 'OMIM',    value: 'md_mim_id'},
      {name: 'RefSeq',                   source: 'NCBI',    value: 'md_refseq_id'},
      {name: 'UniProt ID',               source: 'UniProt', value: 'md_prot_id'},
      {name: 'Ensembl ID',               source: 'Ensembl', value: 'md_ensembl_id'},
      {name: 'Vega ID',                  source: 'Vega',    value: 'md_vega_id'},
      {name: 'UCSC ID',                  source: 'UCSC',    value: 'md_ucsc_id'},
      {name: 'Mouse genome database ID', source: 'MGI',     value: 'md_mgd_id'},
      {name: 'Rat genome database ID',   source: 'RGD',     value: 'md_rgd_id'}
    ]
  },
  OUTPUT: [
    'Text', 'JSON', 'Make perl code', 'Make tiny URL'
  ]
});