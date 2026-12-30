export const travelMapSlug = 'travel-map';

export const mapRoutes = {
  heritage: {
    prefix: "A",
    color: "#9e3c2c",
    points: [
      [
        158,
        224
      ],
      [
        168,
        255
      ],
      [
        204,
        258
      ]
    ]
  },
  wildlife: {
    prefix: "B",
    color: "#28634a",
    points: [
      [
        438,
        164
      ],
      [
        462,
        196
      ],
      [
        487,
        216
      ]
    ]
  },
  coast: {
    prefix: "C",
    color: "#175e88",
    points: [
      [
        106,
        286
      ],
      [
        217,
        380
      ],
      [
        230,
        414
      ]
    ]
  },
  family: {
    prefix: "D",
    color: "#704285",
    points: [
      [
        128,
        202
      ],
      [
        138,
        269
      ],
      [
        251,
        216
      ]
    ]
  },
  countryside: {
    prefix: "E",
    color: "#8a5a10",
    points: [
      [
        280,
        103
      ],
      [
        306,
        82
      ],
      [
        276,
        61
      ]
    ]
  }
} as const;

export const routeIds = Object.keys(mapRoutes) as (keyof typeof mapRoutes)[];

export const mapSources = {
  heritage: [
    "https://sedefaro.pt/informacoes/",
    "https://www.visitportugal.com/en/content/museu-municipal-de-faro"
  ],
  wildlife: [
    "https://www.icnf.pt/api/file/doc/f61c223d0d89e467#page=20",
    "https://cp.pt/info/documents/d/cp/comboios-regionais-vila-real-s-antonio-lagos#page=1"
  ],
  coast: [
    "https://www.ilhadeserta.com/shuttle-ferry",
    "https://www.ilhadeserta.com/beach"
  ],
  family: [
    "https://www.ccvalg.pt/public/cont.php?id=6&subid=19",
    "https://minigolfe.pt/campos-de-minigolfe/faro/alameda-joao-de-deus/"
  ],
  countryside: [
    "https://bilheteira.patrimoniocultural.gov.pt/pt/monument/35",
    "https://www.vamusalgarve.pt/",
    "https://turismo.diocese-algarve.pt/vigararias/item/201-paroquia-de-estoi",
    "https://www.pousadas.pt/pt/hotel/pousada-estoi",
    "https://rotaliterariadoalgarve.tcn.pt/download/booklet/rla-06-estoi-pt.pdf"
  ],
  general: [
    "https://www.proximo.pt/",
    "https://www.visitportugal.com/en/content/a-day-out-in-faro"
  ]
} as const;
