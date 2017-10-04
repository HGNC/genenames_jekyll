package Test::Data::Genefamily::Service::Set;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use JSON qw( decode_json );

extends qw(
  Test::JSONService
);

has expected_result => (
  is => 'ro',
  isa => 'Maybe[HashRef]'
);

override tests => sub {
  my $self = shift;
  super();

  unless($self->expected_empty || $self->expected_error){
    my $json = JSON->new;
    my $result = $json->decode($self->response->content);
    isa_ok $result, 'HASH', 'The result';
    cmp_deeply $result, $self->expected_result, 'Has expected data';
  }
};

Test::Data::Genefamily::Service::Set->new(
  url => 'http://localhost:3001/cgi-bin/genefamily/set?id=652',
  expected_result => {
    resources => undef,
    genes => undef,
    advisors => undef,
    superFamilies => undef,
    subFamilies => [
      {
        rootSymbol => "MAP4K",
        familyID => "655",
        familyName => "Mitogen-activated protein kinase kinase kinase kinases"
      },
      {
        rootSymbol => "MAP3K",
        familyID => "654",
        familyName => "Mitogen-activated protein kinase kinase kinases"
      },
      {
        rootSymbol => "MAP2K",
        familyID => "653",
        familyName => "Mitogen-activated protein kinase kinases"
      },
      {
        rootSymbol => "MAPKAPK",
        familyID => "1156",
        familyName => "Mitogen-activated protein kinase-activated protein kinases"
      },
      {
        rootSymbol => "MAPK",
        familyID => "651",
        familyName => "Mitogen-activated protein kinases"
      }
    ],
    recursiveGeneCount => "60",
    familyID => "652",
    familyName => "Mitogen-activated protein kinase cascade"
  }
)->run;

Test::Data::Genefamily::Service::Set->new(
  url => 'http://localhost:3001/cgi-bin/genefamily/set?id=654',
  expected_result => {
    typicalGene => "MAP3K1",
    resources => [
      {
        url => "http://flybase.org/reports/FBgg0000218.html",
        name => "FlyBase gene group: STE11 KINASES (MAPK KINASE KINASES)"
      }
    ],
    typicalUniProt => "Q13233",
    genes => [
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000059486",
        approvedSymbol => "MAP3K1",
        hgncID => "6848",
        synonyms => [
          {
            symbol => "MEKK"
          },
          {
            symbol => "MAPKKK1"
          }
        ],
        chromosome => "5q11.2",
        highlight => JSON::PP::true,
        ncbiGeneID => "4214",
        customSort => "MAP3K1",
        previousSymbols => [
          {
            symbol => "MEKK1"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000095015",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 1"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000153397",
        approvedSymbol => "MAP3K2",
        hgncID => "6854",
        synonyms => [
          {
            symbol => "MEKK2B"
          }
        ],
        chromosome => "2q14.3",
        highlight => JSON::PP::true,
        ncbiGeneID => "10746",
        customSort => "MAP3K2",
        previousSymbols => [
          {
            symbol => "MEKK2"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000169967",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 2"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000178905",
        approvedSymbol => "MAP3K3",
        hgncID => "6855",
        synonyms => [
          {
            symbol => "MAPKKK3"
          }
        ],
        chromosome => "17q23.3",
        highlight => JSON::PP::true,
        ncbiGeneID => "4215",
        customSort => "MAP3K3",
        previousSymbols => [
          {
            symbol => "MEKK3"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000198909",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 3"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000015968",
        approvedSymbol => "MAP3K4",
        hgncID => "6856",
        synonyms => [
          {
            symbol => "MTK1"
          },
          {
            symbol => "MAPKKK4"
          },
          {
            symbol => "KIAA0213"
          }
        ],
        chromosome => "6q26",
        highlight => JSON::PP::true,
        ncbiGeneID => "4216",
        customSort => "MAP3K4",
        previousSymbols => [
          {
            symbol => "MEKK4"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000085511",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 4"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000015647",
        approvedSymbol => "MAP3K5",
        hgncID => "6857",
        synonyms => [
          {
            symbol => "MAPKKK5"
          },
          {
            symbol => "ASK1"
          }
        ],
        chromosome => "6q23.3",
        highlight => JSON::PP::true,
        ncbiGeneID => "4217",
        customSort => "MAP3K5",
        previousSymbols => [
          {
            symbol => "MEKK5"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000197442",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 5"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000004631",
        customSort => "MAP3K6",
        approvedSymbol => "MAP3K6",
        commonRootSymbol => [
          "MAP3K"
        ],
        hgncID => "6858",
        synonyms => [
          {
            symbol => "MAPKKK6"
          },
          {
            symbol => "ASK2"
          },
          {
            symbol => "MEKK6"
          }
        ],
        chromosome => "1p36.11",
        familyID => "654",
        ensemblGeneID => "ENSG00000142733",
        highlight => JSON::PP::true,
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "9064",
        approvedName => "mitogen-activated protein kinase kinase kinase 6"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000015217",
        approvedSymbol => "MAP3K7",
        hgncID => "6859",
        synonyms => [
          {
            symbol => "MEKK7"
          }
        ],
        chromosome => "6q15",
        highlight => JSON::PP::true,
        ncbiGeneID => "6885",
        customSort => "MAP3K7",
        previousSymbols => [
          {
            symbol => "TAK1"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000135341",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 7"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000017889",
        approvedSymbol => "MAP3K8",
        hgncID => "6860",
        synonyms => [
          {
            symbol => "Tpl-2"
          },
          {
            symbol => "EST"
          },
          {
            symbol => "c-COT"
          },
          {
            symbol => "MEKK8"
          }
        ],
        chromosome => "10p11.23",
        highlight => JSON::PP::true,
        ncbiGeneID => "1326",
        customSort => "MAP3K8",
        previousSymbols => [
          {
            symbol => "COT"
          },
          {
            symbol => "ESTF"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000107968",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 8"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000171249",
        approvedSymbol => "MAP3K9",
        hgncID => "6861",
        synonyms => [
          {
            symbol => "PRKE1"
          },
          {
            symbol => "MEKK9"
          }
        ],
        chromosome => "14q24.2",
        highlight => JSON::PP::true,
        ncbiGeneID => "4293",
        customSort => "MAP3K9",
        previousSymbols => [
          {
            symbol => "MLK1"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000006432",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 9"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000182591",
        approvedSymbol => "MAP3K10",
        hgncID => "6849",
        synonyms => [
          {
            symbol => "MST"
          },
          {
            symbol => "MEKK10"
          }
        ],
        chromosome => "19q13.2",
        highlight => JSON::PP::true,
        ncbiGeneID => "4294",
        customSort => "MAP3K10",
        previousSymbols => [
          {
            symbol => "MLK2"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000130758",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 10"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000166529",
        approvedSymbol => "MAP3K11",
        hgncID => "6850",
        synonyms => [
          {
            symbol => "SPRK"
          },
          {
            symbol => "MEKK11"
          }
        ],
        chromosome => "11q13.1",
        highlight => JSON::PP::true,
        ncbiGeneID => "4296",
        customSort => "MAP3K11",
        previousSymbols => [
          {
            symbol => "MLK3"
          },
          {
            symbol => "PTK1"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000173327",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 11"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000169854",
        approvedSymbol => "MAP3K12",
        hgncID => "6851",
        synonyms => [
          {
            symbol => "MUK"
          },
          {
            symbol => "DLK"
          },
          {
            symbol => "ZPKP1"
          },
          {
            symbol => "MEKK12"
          }
        ],
        chromosome => "12q13.13",
        highlight => JSON::PP::true,
        ncbiGeneID => "7786",
        customSort => "MAP3K12",
        previousSymbols => [
          {
            symbol => "ZPK"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000139625",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 12"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000156673",
        customSort => "MAP3K13",
        approvedSymbol => "MAP3K13",
        commonRootSymbol => [
          "MAP3K"
        ],
        hgncID => "6852",
        synonyms => [
          {
            symbol => "LZK"
          },
          {
            symbol => "MEKK13"
          }
        ],
        chromosome => "3q27.2",
        familyID => "654",
        ensemblGeneID => "ENSG00000073803",
        highlight => JSON::PP::true,
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "9175",
        approvedName => "mitogen-activated protein kinase kinase kinase 13"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000180364",
        customSort => "MAP3K14",
        approvedSymbol => "MAP3K14",
        commonRootSymbol => [
          "MAP3K"
        ],
        hgncID => "6853",
        synonyms => [
          {
            symbol => "NIK"
          },
          {
            symbol => "HSNIK"
          },
          {
            symbol => "FTDCR1B"
          },
          {
            symbol => "HS"
          }
        ],
        chromosome => "17q21.31",
        familyID => "654",
        ensemblGeneID => "ENSG00000006062",
        highlight => JSON::PP::true,
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "9020",
        approvedName => "mitogen-activated protein kinase kinase kinase 14"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000022724",
        customSort => "MAP3K15",
        approvedSymbol => "MAP3K15",
        commonRootSymbol => [
          "MAP3K"
        ],
        hgncID => "31689",
        synonyms => [
          {
            symbol => "bA723P2.3"
          },
          {
            symbol => "FLJ16518"
          },
          {
            symbol => "ASK3"
          }
        ],
        chromosome => "Xp22.12",
        familyID => "654",
        ensemblGeneID => "ENSG00000180815",
        highlight => JSON::PP::true,
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "389840",
        approvedName => "mitogen-activated protein kinase kinase kinase 15"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000179718",
        customSort => "MAP3K16",
        approvedSymbol => "TAOK1",
        commonRootSymbol => [
          "MAP3K"
        ],
        hgncID => "29259",
        synonyms => [
          {
            symbol => "KIAA1361"
          },
          {
            symbol => "MARKK"
          },
          {
            symbol => "PSK2"
          },
          {
            symbol => "MAP3K16",
            highlight => JSON::PP::true
          },
          {
            symbol => "FLJ14314"
          },
          {
            symbol => "TAO1"
          }
        ],
        chromosome => "17q11.2",
        familyID => "654",
        ensemblGeneID => "ENSG00000160551",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "57551",
        approvedName => "TAO kinase 1"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000132111",
        customSort => "MAP3K17",
        approvedSymbol => "TAOK2",
        commonRootSymbol => [
          "MAP3K"
        ],
        hgncID => "16835",
        synonyms => [
          {
            symbol => "TAO1"
          },
          {
            symbol => "KIAA0881"
          },
          {
            symbol => "PSK"
          },
          {
            symbol => "PSK1"
          },
          {
            symbol => "TAO2"
          },
          {
            symbol => "MAP3K17",
            highlight => JSON::PP::true
          }
        ],
        chromosome => "16p11.2",
        familyID => "654",
        ensemblGeneID => "ENSG00000149930",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "9344",
        approvedName => "TAO kinase 2"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000168875",
        customSort => "MAP3K18",
        approvedSymbol => "TAOK3",
        commonRootSymbol => [
          "MAP3K"
        ],
        hgncID => "18133",
        synonyms => [
          {
            symbol => "JIK"
          },
          {
            symbol => "DPK"
          },
          {
            symbol => "MAP3K18",
            highlight => JSON::PP::true
          }
        ],
        chromosome => "12q",
        familyID => "654",
        ensemblGeneID => "ENSG00000135090",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "51347",
        approvedName => "TAO kinase 3"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000074083",
        approvedSymbol => "MAP3K19",
        hgncID => "26249",
        synonyms => [
          {
            symbol => "FLJ23074"
          },
          {
            symbol => "RCK"
          }
        ],
        chromosome => "2q21.3",
        highlight => JSON::PP::true,
        ncbiGeneID => "80122",
        customSort => "MAP3K19",
        previousSymbols => [
          {
            symbol => "YSK4"
          }
        ],
        commonRootSymbol => [
          "MAP3K"
        ],
        familyID => "654",
        ensemblGeneID => "ENSG00000176601",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        approvedName => "mitogen-activated protein kinase kinase kinase 19"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000132297",
        customSort => "MAP3K20",
        approvedSymbol => "MAP3K20",
        commonRootSymbol => [
          "MAP3K"
        ],
        hgncID => "17797",
        synonyms => [
          {
            symbol => "MLTKalpha"
          },
          {
            symbol => "MLTKbeta"
          },
          {
            symbol => "ZAK"
          },
          {
            symbol => "MLTK"
          },
          {
            symbol => "MLK7"
          },
          {
            symbol => "MRK"
          }
        ],
        chromosome => "2q31.1",
        familyID => "654",
        ensemblGeneID => "ENSG00000091436",
        highlight => JSON::PP::true,
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "51776",
        approvedName => "mitogen-activated protein kinase kinase kinase 20"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000037889",
        customSort => "MAP3K21",
        approvedSymbol => "MAP3K21",
        commonRootSymbol => [
        "MAP3K"
        ],
        hgncID => "29798",
        synonyms => [
          {
            symbol => "KIAA1804"
          },
          {
            symbol => "MLK4"
          }
        ],
        chromosome => "1q42.2",
        familyID => "654",
        ensemblGeneID => "ENSG00000143674",
        highlight => JSON::PP::true,
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "84451",
        approvedName => "mitogen-activated protein kinase kinase kinase 21"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000021446",
        customSort => "MAP3K22",
        approvedSymbol => "ARAF",
        commonRootSymbol => [
          "MAP3K"
        ],
        previousSymbols => [
          {
            symbol => "ARAF1"
          }
        ],
        hgncID => "646",
        chromosome => "Xp11.3",
        familyID => "654",
        ensemblGeneID => "ENSG00000078061",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "369",
        approvedName => "A-Raf proto-oncogene, serine/threonine kinase"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000157457",
        customSort => "MAP3K23",
        approvedSymbol => "BRAF",
        commonRootSymbol => [
          "MAP3K"
        ],
        hgncID => "1097",
        synonyms => [
          {
            symbol => "BRAF1"
          }
        ],
        chromosome => "7q34",
        familyID => "654",
        ensemblGeneID => "ENSG00000157764",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "673",
        approvedName => "B-Raf proto-oncogene, serine/threonine kinase"
      },
      {
        locusType => "gene with protein product",
        status => "Approved",
        vegaGeneID => "OTTHUMG00000129789",
        customSort => "MAP3K24",
        approvedSymbol => "RAF1",
        commonRootSymbol => [
          "MAP3K"
        ],
        hgncID => "9829",
        synonyms => [
          {
            symbol => "Raf-1"
          },
          {
            symbol => "c-Raf"
          },
          {
            symbol => "CRAF"
          }
        ],
        chromosome => "3p25.2",
        familyID => "654",
        ensemblGeneID => "ENSG00000132155",
        familyName => "Mitogen-activated protein kinase kinase kinases",
        ncbiGeneID => "5894",
        approvedName => "Raf-1 proto-oncogene, serine/threonine kinase"
      }
    ],
    advisors => undef,
    superFamilies => [
      {
        rootSymbol => "",
        familyID => "652",
        familyName => "Mitogen-activated protein kinase cascade"
      }
    ],
    typicalGeneID => "6848",
    subFamilies => undef,
    description => {
      source => "Wikipedia",
      body => "MAP kinase kinase kinase (or MAP3K or MEKK ) is a serine/threonine-specific protein kinase which acts upon MAP kinase kinase.",
      sourceURL => "https://en.wikipedia.org/wiki/MAP kinase kinase kinase",
      label => "MAP kinase kinase kinase"
    },
    recursiveGeneCount => "0",
    rootSymbol => "MAP3K",
    familyID => "654",
    aliases => '"MEKK"',
    familyName => "Mitogen-activated protein kinase kinase kinases"
  }
)->run;

Test::Data::Genefamily::Service::Set->new(
  url => 'http://localhost:3001/cgi-bin/genefamily/set?id=654686788',
  expected_empty => 1
)->run;

Test::Data::Genefamily::Service::Set->new(
  url => 'http://localhost:3001/cgi-bin/genefamily/set',
  expected_error => 1
)->run;

1;