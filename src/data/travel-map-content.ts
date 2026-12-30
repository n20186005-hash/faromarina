import type { languagesList } from '../i18n/ui';
import type { mapRoutes } from './travel-map';

type RouteId = keyof typeof mapRoutes;
type Stop = { name: string; minutes: string; detail: string };
type Route = {
  name: string;
  time: string;
  intro: string;
  stops: [Stop, Stop, Stop];
  advice: string;
  sources: string[];
};
type Language = (typeof languagesList)[number];
interface TravelMapContent {
  heading: string;
  title: string;
  description: string;
  intro: string;
  caption: string;
  map: Record<'area' | 'north' | 'faro' | 'lagoon' | 'ocean' | 'marim' | 'estoi', string>;
  labels: Record<'tips' | 'faq' | 'sources' | 'visitMinutes', string>;
  routes: Record<RouteId, Route>;
  tips: string[];
  faq: { question: string; answer: string }[];
  sources: string[];
}

export const travelMapContent: Record<Language, TravelMapContent> = {
  pt: {
    heading: "Mapa turístico de Faro: 5 roteiros a partir da marina",
    title: "Mapa turístico de Faro | 5 roteiros no Algarve",
    description: "Escolha entre cinco roteiros de Faro, da Cidade Velha à Ria Formosa e a Estoi. Planeie os trajetos, o tempo de visita e o regresso.",
    intro: "Da marina chega-se a pé à Cidade Velha e a duas paragens com miúdos. Para observar aves, siga para leste até Olhão; para chegar ao Atlântico, apanhe o barco para a Ilha Deserta; para conhecer uma aldeia do interior, vá até Estoi. Escolha um roteiro por meio dia e organize primeiro o regresso quando depender de barco ou autocarro.",
    caption: "Mapa esquemático · sem escala",
    map: {
      area: "Faro e arredores",
      north: "Norte",
      faro: "Faro",
      lagoon: "Ria Formosa",
      ocean: "Atlântico",
      marim: "Olhão / Marim",
      estoi: "Estoi"
    },
    labels: {
      tips: "Conselhos para a viagem",
      faq: "Perguntas frequentes",
      sources: "Horários e fontes",
      visitMinutes: "Minutos de visita"
    },
    routes: {
      heritage: {
        name: "Património na Cidade Velha",
        time: "2–3 h · percurso pedonal",
        intro: "Da entrada da muralha ao antigo convento. Ideal para conhecer Faro com pouco tempo.",
        stops: [
          {
            name: "Arco da Vila",
            minutes: "10–15",
            detail: "Manhã. Da marina, 2–5 min a pé. A passagem exterior é gratuita."
          },
          {
            name: "Sé de Faro",
            minutes: "35–60",
            detail: "A meio da manhã, 3–5 min a pé. Interior com bilhete. O horário turístico termina mais cedo ao sábado e não funciona ao domingo."
          },
          {
            name: "Museu Municipal de Faro",
            minutes: "45–60",
            detail: "Mais tarde na manhã, 2–5 min a pé. Consulte entradas e horários antes de sair; veja o mosaico romano. Se estiver fechado, fique pelas praças da Vila Adentro."
          }
        ],
        advice: "Faça o percurso a pé por conta própria. Consulte a Sé antes de planear a subida à torre; o largo é uma boa paragem sem bilhete.",
        sources: [
          "Sé de Faro",
          "Museu Municipal"
        ]
      },
      wildlife: {
        name: "Aves e sapal em Marim",
        time: "3–4 h · ida e volta desde Faro",
        intro: "Para quem gosta de caminhadas tranquilas e observação de aves. A Quinta de Marim fica a leste de Olhão.",
        stops: [
          {
            name: "Centro de Educação Ambiental de Marim",
            minutes: "20–30",
            detail: "De manhã. Conte 15–25 min de comboio Faro–Olhão e 10–15 min de táxi desde a estação, além da espera; de carro, cerca de 25–35 min desde Faro. Confirme acesso e entradas com o parque."
          },
          {
            name: "Passadiço junto ao sapal",
            minutes: "15–25",
            detail: "A pé, 5–15 min desde o centro. Observe as lamas expostas na maré baixa sem sair do percurso sinalizado. Acesso sujeito à abertura da quinta."
          },
          {
            name: "Moinho de Maré de Marim",
            minutes: "15–25",
            detail: "A pé, mais 5–15 min. Veja o exterior se o interior estiver fechado. Regresse pela rota da quinta e combine a recolha ou o comboio de volta."
          }
        ],
        advice: "Percurso pedestre autónomo. Leve binóculos, mantenha distância das aves e confirme junto do parque as condições para visitas de grupo.",
        sources: [
          "Guia do ICNF",
          "Comboios CP"
        ]
      },
      coast: {
        name: "Do cais ao Atlântico",
        time: "4–5 h · barco de ida e volta",
        intro: "Um dia de praia sem carro: a partir da muralha chega-se à Ilha Deserta, uma ilha-barreira da ria.",
        stops: [
          {
            name: "Cais da Porta Nova",
            minutes: "15–30",
            detail: "De manhã, 8–12 min a pé desde a marina. Chegue com margem e confirme que o bilhete sai deste cais, em Faro."
          },
          {
            name: "Cais da Ilha Deserta",
            minutes: "10–15",
            detail: "De barco, conte cerca de 45 min no ferry ou 15 min na lancha rápida. Confirme o último regresso ao chegar."
          },
          {
            name: "Praia da Ilha Deserta",
            minutes: "60–120",
            detail: "Pelo passadiço, cerca de 5–10 min a pé até à areia. A praia é de acesso livre. Respeite a sinalização, evite as dunas e volte pelo mesmo caminho."
          }
        ],
        advice: "Reserve diretamente o barco se precisar de uma partida específica. O ferry é suficiente para visitar a ilha por conta própria; leve água e proteção solar.",
        sources: [
          "Travessias Animaris",
          "Praia e passadiço"
        ]
      },
      family: {
        name: "Faro com crianças",
        time: "2½–3½ h · a pé",
        intro: "Uma pausa na marina, experiências de ciência e espaço para brincar. O jardim funciona bem como alternativa ao centro em caso de encerramento.",
        stops: [
          {
            name: "Jardim Manuel Bivar",
            minutes: "15–25",
            detail: "De manhã, junto à marina. Passeio público gratuito, com espaço para uma pausa antes do museu."
          },
          {
            name: "Centro Ciência Viva do Algarve",
            minutes: "45–75",
            detail: "A pé, 8–12 min. Visita com bilhete; chegue na abertura da manhã ou depois da pausa do almoço. Fecha à segunda e tem horário de inverno específico."
          },
          {
            name: "Jardim da Alameda João de Deus",
            minutes: "30–60",
            detail: "A pé, 12–20 min. Deixe o parque infantil para a tarde, quando houver sombra. Entrada livre no jardim; confirme o portão em dias de horário reduzido."
          }
        ],
        advice: "Veja horários e condições de marcação para oficinas ou grupos. Com carrinho de bebé, conte com calçada e use as ruas exteriores à muralha se preferir evitar escadas.",
        sources: [
          "Horário Ciência Viva",
          "Jardim da Alameda"
        ]
      },
      countryside: {
        name: "Estoi e a paisagem rural",
        time: "2½–4 h · ida e volta desde Faro",
        intro: "Da igreja ao núcleo antigo e ao palácio. Uma manhã de praças e ruas de aldeia no interior algarvio.",
        stops: [
          {
            name: "Igreja Matriz de Estoi",
            minutes: "15–25",
            detail: "De manhã, 20–30 min de carro desde Faro ou linha 65 até Estoi. Comece no Largo da Liberdade, de acesso livre, e confirme com a paróquia se o interior está aberto."
          },
          {
            name: "Largo de Ossónoba",
            minutes: "15–25",
            detail: "A pé, 3–8 min pela malha antiga. A praça arborizada é pública e um bom sítio para uma pausa."
          },
          {
            name: "Palácio de Estoi",
            minutes: "20–40",
            detail: "A pé, 3–8 min. O palácio funciona como pousada. Confirme com a receção se pode visitar os jardins; conte com o exterior como alternativa."
          }
        ],
        advice: "Confirme a última carreira da Vamus antes de sair e combine táxi se o horário for apertado. As ruínas de Milreu estão temporariamente encerradas para obras; consulte o aviso oficial antes de planear uma visita futura.",
        sources: [
          "Encerramento de Milreu",
          "Vamus Algarve",
          "Paróquia de Estoi",
          "Pousada Palácio de Estoi",
          "Percurso no centro de Estoi"
        ]
      }
    },
    tips: [
      "Na primavera e no outono, comece ao ar livre de manhã. No verão, faça a parte exposta cedo e reserve o meio do dia para sombra ou um museu.",
      "Se a travessia for essencial, confirme ida e volta assim que escolher a data. A linha urbana 16 da Próximo serve a Praia de Faro, alternativa em terra à Ilha Deserta.",
      "Leve identificação e guarde cópias offline do itinerário e dos documentos. Confirme os requisitos de entrada aplicáveis ao seu passaporte e leve um cartão e algum dinheiro em euros para compras pequenas.",
      "Use apenas trilhos e passadiços assinalados, mantenha as dunas intactas e respeite o culto nas igrejas. Em caso de emergência em Portugal, ligue 112."
    ],
    faq: [
      {
        question: "Qual é o melhor roteiro se só tiver duas horas?",
        answer: "Comece no Arco da Vila, atravesse o Largo da Sé e escolha o interior da Sé ou o Museu Municipal consoante o horário."
      },
      {
        question: "É possível fazer os roteiros sem carro?",
        answer: "Sim. Os dois circuitos urbanos fazem-se a pé e a Ilha Deserta tem ligação de barco. Para Marim, junte comboio e táxi; para Estoi, conte com o horário da Vamus ou reserve táxi."
      },
      {
        question: "Que roteiro funciona melhor com crianças pequenas?",
        answer: "O roteiro do jardim e do Ciência Viva permite encurtar facilmente a visita e trocar a ordem conforme a pausa do centro ou o tempo."
      },
      {
        question: "E se o barco não sair?",
        answer: "Confirme a linha 16 para a Praia de Faro, acessível por ponte. Com mau tempo, prefira a Cidade Velha ou o Ciência Viva nos respetivos horários."
      }
    ],
    sources: [
      "Autocarro 16 Próximo",
      "Faro e Cidade Velha"
    ]
  },
  en: {
    heading: "Faro travel map: five routes from the marina",
    title: "Faro Travel Map | 5 Algarve Itineraries",
    description: "Choose five routes from Faro, from the Old Town to Ria Formosa and Estoi. Plan your stops, travel time and way back.",
    intro: "Walk from the marina into the Old Town or take the kids across central Faro. For birds, head east to Olhão; for the Atlantic, sail to Ilha Deserta; for a village morning, head inland to Estoi. Pick one route per half day and plan your return first if you depend on a boat or bus.",
    caption: "Schematic map · not to scale",
    map: {
      area: "Faro and surroundings",
      north: "North",
      faro: "Faro",
      lagoon: "Ria Formosa",
      ocean: "Atlantic",
      marim: "Olhão / Marim",
      estoi: "Estoi"
    },
    labels: {
      tips: "Trip tips",
      faq: "Frequently asked questions",
      sources: "Timetables and sources",
      visitMinutes: "Visit time in minutes"
    },
    routes: {
      heritage: {
        name: "Old Town heritage",
        time: "2–3 hr · on foot",
        intro: "From the city gate to the former convent. An easy first look at Faro if time is short.",
        stops: [
          {
            name: "Arco da Vila",
            minutes: "10–15",
            detail: "Morning. Walk 2–5 min from the marina. The outdoor passage is free to use."
          },
          {
            name: "Faro Cathedral (Sé de Faro)",
            minutes: "35–60",
            detail: "Mid-morning, 3–5 min on foot. Ticketed interior. Tourist visiting ends earlier on Saturdays and is closed on Sundays."
          },
          {
            name: "Faro Municipal Museum",
            minutes: "45–60",
            detail: "Later in the morning, 2–5 min on foot. Check admission and hours before leaving; look for the Roman mosaic. If closed, explore the squares of Vila Adentro."
          }
        ],
        advice: "Walk it independently. Check cathedral access before planning a tower climb; the square is a worthwhile free stop.",
        sources: [
          "Faro Cathedral",
          "Municipal Museum"
        ]
      },
      wildlife: {
        name: "Birds and marshes at Marim",
        time: "3–4 hr · return from Faro",
        intro: "For quiet walking and birdwatching. Quinta de Marim lies east of Olhão.",
        stops: [
          {
            name: "Marim Environmental Education Centre",
            minutes: "20–30",
            detail: "Morning. Allow 15–25 min by train from Faro to Olhão and 10–15 min by taxi from the station, plus waiting; by car allow 25–35 min from Faro. Check access and admission with the park."
          },
          {
            name: "Saltmarsh boardwalk",
            minutes: "15–25",
            detail: "Walk 5–15 min from the centre. Look for exposed mud at low tide from the marked trail. Access depends on the site being open."
          },
          {
            name: "Marim Tide Mill",
            minutes: "15–25",
            detail: "Walk a further 5–15 min. View the outside if the interior is closed. Follow the estate route back and arrange your lift or train home."
          }
        ],
        advice: "Walk independently with binoculars, give birds space and ask the park about arrangements for group visits.",
        sources: [
          "ICNF park guide",
          "CP trains"
        ]
      },
      coast: {
        name: "From the pier to the Atlantic",
        time: "4–5 hr · return by boat",
        intro: "A car-free beach outing from the city walls to Ilha Deserta, one of the lagoon’s barrier islands.",
        stops: [
          {
            name: "Porta Nova Pier",
            minutes: "15–30",
            detail: "Morning, 8–12 min on foot from the marina. Arrive early and check your ticket departs from this Faro pier."
          },
          {
            name: "Ilha Deserta landing pier",
            minutes: "10–15",
            detail: "Allow around 45 min on the ferry or 15 min by fast boat. Check the last return before leaving the pier."
          },
          {
            name: "Ilha Deserta beach",
            minutes: "60–120",
            detail: "Take the boardwalk for 5–10 min to the sand. Beach access is free. Follow signs, stay off the dunes and return the same way."
          }
        ],
        advice: "Book directly if you need a particular sailing. The ferry is enough for an independent visit; take water and sun protection.",
        sources: [
          "Animaris sailings",
          "Beach and boardwalk"
        ]
      },
      family: {
        name: "Faro with children",
        time: "2½–3½ hr · on foot",
        intro: "A waterfront pause, hands-on science and room to play. The garden is an easy fallback when the centre is shut.",
        stops: [
          {
            name: "Manuel Bivar Garden",
            minutes: "15–25",
            detail: "Morning, by the marina. This public promenade is free and a convenient break before the museum."
          },
          {
            name: "Algarve Ciência Viva Centre",
            minutes: "45–75",
            detail: "Walk 8–12 min. Ticketed; aim for morning opening or after the lunch break. Closed Monday, with separate winter hours."
          },
          {
            name: "Alameda João de Deus Garden",
            minutes: "30–60",
            detail: "Walk 12–20 min. Save the playground for the afternoon when there is shade. The garden is free; check gate hours on shorter opening days."
          }
        ],
        advice: "Check booking requirements for workshops or groups. With a pushchair, allow for cobbles and use streets outside the walls to avoid steps.",
        sources: [
          "Ciência Viva opening hours",
          "Alameda garden"
        ]
      },
      countryside: {
        name: "Estoi and the countryside",
        time: "2½–4 hr · return from Faro",
        intro: "From the parish church to the oldest lanes and the palace. A village morning in the Algarve hinterland.",
        stops: [
          {
            name: "Estoi Parish Church",
            minutes: "15–25",
            detail: "Morning, 20–30 min by car from Faro or take bus 65 to Estoi. Start in the freely accessible Largo da Liberdade and ask the parish about visiting inside."
          },
          {
            name: "Largo de Ossónoba",
            minutes: "15–25",
            detail: "Walk 3–8 min through the old streets. The tree-lined public square is a good place for a break."
          },
          {
            name: "Estoi Palace",
            minutes: "20–40",
            detail: "Walk 3–8 min. The palace operates as a hotel. Ask reception whether the gardens can be visited; the exterior is an alternative."
          }
        ],
        advice: "Check the last Vamus bus and arrange a taxi if connections are tight. The Milreu ruins are temporarily closed for works; check the official notice before planning a future visit.",
        sources: [
          "Milreu closure notice",
          "Vamus Algarve",
          "Estoi parish",
          "Pousada Palácio de Estoi",
          "Walking route through Estoi"
        ]
      }
    },
    tips: [
      "In spring and autumn, start outdoors in the morning. In summer, do exposed sections early and spend the middle of the day in shade or a museum.",
      "If the island is essential, confirm both sailings once you choose a date. Próximo city bus 16 serves Praia de Faro, an overland alternative to Ilha Deserta.",
      "Carry ID and save offline copies of your itinerary and documents. Check entry rules for your passport and bring a card and a few euros for small purchases.",
      "Stay on marked trails and boardwalks, protect the dunes and respect church services. In an emergency in Portugal, call 112."
    ],
    faq: [
      {
        question: "Which route fits a two-hour visit?",
        answer: "Start at Arco da Vila, cross Largo da Sé and choose either the cathedral interior or the Municipal Museum according to opening hours."
      },
      {
        question: "Can I do the routes without a car?",
        answer: "Yes. Walk the two city routes and take a boat to Ilha Deserta. Use train plus taxi for Marim and check Vamus or book a taxi for Estoi."
      },
      {
        question: "Which route works best with small children?",
        answer: "The garden and science route is easy to shorten or reorder around the centre’s lunch closure and the weather."
      },
      {
        question: "What if the boat is cancelled?",
        answer: "Check bus 16 for Praia de Faro, accessible by bridge. In bad weather, pick the Old Town or Ciência Viva during opening hours."
      }
    ],
    sources: [
      "Próximo bus 16",
      "Faro and its Old Town"
    ]
  },
  zh: {
    heading: "法鲁旅游地图：从码头出发的五条路线",
    title: "法鲁旅游地图｜阿尔加维五条自助路线",
    description: "从法鲁码头出发，按地图选择老城、湿地、海岛、亲子或乡野路线，提前安排游览时间、交通和返程。",
    intro: "从码头可以步行进老城，也能在市区带孩子逛公园和科学馆。想观鸟就往东到奥良，想看大西洋就乘船去荒岛，想逛内陆村庄就去埃斯托伊。每半天选一条路线，坐船或搭巴士时先定返程。",
    caption: "路线示意图 · 非等比例",
    map: {
      area: "法鲁及周边",
      north: "北",
      faro: "法鲁",
      lagoon: "里亚福莫萨潟湖",
      ocean: "大西洋",
      marim: "奥良／马林",
      estoi: "埃斯托伊"
    },
    labels: {
      tips: "出行贴士",
      faq: "常见问题",
      sources: "时刻表与资料来源",
      visitMinutes: "建议停留时间（分钟）"
    },
    routes: {
      heritage: {
        name: "老城人文线",
        time: "2–3 小时 · 全程步行",
        intro: "从城门走到旧修道院。第一次到法鲁、时间又不多时，适合从这里开始。",
        stops: [
          {
            name: "维拉拱门（Arco da Vila）",
            minutes: "10–15",
            detail: "上午从码头步行约 2–5 分钟。城门外部和通道免费开放。"
          },
          {
            name: "法鲁主教座堂（Sé de Faro）",
            minutes: "35–60",
            detail: "上午从拱门步行 3–5 分钟。室内参观需购票，周六较早结束，周日不接待观光。"
          },
          {
            name: "法鲁市立博物馆",
            minutes: "45–60",
            detail: "从座堂步行 2–5 分钟，适合安排在上午后段。出发前查开放和票务，可看罗马马赛克。遇闭馆就逛老城各个广场。"
          }
        ],
        advice: "路线可全程自助。想登塔时先查座堂安排，即便不买票，也可在座堂广场停留。",
        sources: [
          "主教座堂参观信息",
          "法鲁市立博物馆"
        ]
      },
      wildlife: {
        name: "马林湿地生态线",
        time: "3–4 小时 · 从法鲁往返",
        intro: "奥良以东的马林庄园，适合慢走和观鸟。",
        stops: [
          {
            name: "马林环境教育中心",
            minutes: "20–30",
            detail: "上午去。法鲁到奥良约 15–25 分钟火车，车站换出租车约 10–15 分钟，另加等车时间。法鲁自驾约 25–35 分钟。提前向公园确认开园和入园办法。"
          },
          {
            name: "盐沼栈道",
            minutes: "15–25",
            detail: "从中心沿步道走约 5–15 分钟。低潮时可从标记步道观察露出的泥滩，进入以园区开放为准。"
          },
          {
            name: "马林潮汐磨坊",
            minutes: "15–25",
            detail: "继续步行约 5–15 分钟。室内若关门，可看磨坊外观。沿园区步道返回，提前安排接车或回程火车。"
          }
        ],
        advice: "可自行走步道。带望远镜、与鸟群保持距离。团体参观请先向公园问预约办法。",
        sources: [
          "葡萄牙自然保护机构 ICNF",
          "葡萄牙铁路 CP"
        ]
      },
      coast: {
        name: "从码头到大西洋",
        time: "4–5 小时 · 乘船往返",
        intro: "从城墙边登船前往潟湖的屏障岛荒岛，适合无车半日海滩游。",
        stops: [
          {
            name: "新门码头（Cais da Porta Nova）",
            minutes: "15–30",
            detail: "早上从游艇码头步行约 8–12 分钟。提前抵达，核对船票是否从法鲁的新门码头出发。"
          },
          {
            name: "荒岛登船码头",
            minutes: "10–15",
            detail: "普通渡轮约 45 分钟，快艇约 15 分钟。抵岛后先找好返回的登船点，核实末班船。"
          },
          {
            name: "荒岛海滩（Praia da Ilha Deserta）",
            minutes: "60–120",
            detail: "沿栈道步行约 5–10 分钟到沙滩，海滩免费。留在标示范围内，勿踩沙丘，原路返回。"
          }
        ],
        advice: "有指定班次需求时可向运营方直接订票。坐渡船即可自助游岛，带足水和防晒用品。",
        sources: [
          "Animaris 船班",
          "海滩与栈道"
        ]
      },
      family: {
        name: "法鲁亲子线",
        time: "2.5–3.5 小时 · 步行",
        intro: "码头边休息、到科学馆动手体验、去公园玩。遇科学馆闭馆，公园仍可作为备选。",
        stops: [
          {
            name: "曼努埃尔·比瓦尔花园",
            minutes: "15–25",
            detail: "上午到码头旁的免费公共步道休息，再开始室内行程。"
          },
          {
            name: "阿尔加维生命科学中心（Ciência Viva）",
            minutes: "45–75",
            detail: "步行约 8–12 分钟。需购票，适合赶上午开馆或午休后入场。周一闭馆，冬季另有时刻表。"
          },
          {
            name: "若昂·德·德乌斯公园",
            minutes: "30–60",
            detail: "再走约 12–20 分钟。下午选择有阴凉的儿童游戏区。花园免费，开门时间较短的日子记得查关门时间。"
          }
        ],
        advice: "科学工作坊或团体活动先查预约规则。推车过石板路时放慢，想避台阶可沿城墙外走。",
        sources: [
          "科学馆开放时间",
          "公园资料"
        ]
      },
      countryside: {
        name: "埃斯托伊乡野线",
        time: "2.5–4 小时 · 从法鲁往返",
        intro: "从堂区教堂走到老街和宫殿，留半天看看阿尔加维内陆村庄的广场和街巷。",
        stops: [
          {
            name: "埃斯托伊堂区教堂",
            minutes: "15–25",
            detail: "上午出发，从法鲁自驾约 20–30 分钟，也可搭 65 路到埃斯托伊。从免费开放的自由广场开始，进教堂前先向堂区确认。"
          },
          {
            name: "奥索诺巴广场（Largo de Ossónoba）",
            minutes: "15–25",
            detail: "穿过村里的老街，步行约 3–8 分钟。广场免费开放，树荫下适合休息。"
          },
          {
            name: "埃斯托伊宫",
            minutes: "20–40",
            detail: "再步行约 3–8 分钟。宫殿现在是酒店，先问前台花园是否接受参观，也可在外面看建筑。"
          }
        ],
        advice: "出发前查 Vamus 末班车，班次不合适就提前安排出租车。米尔雷乌遗址因施工临时关闭，日后想参观请先查官方公告。",
        sources: [
          "米尔雷乌遗址闭馆公告",
          "Vamus 巴士",
          "埃斯托伊堂区",
          "埃斯托伊宫酒店",
          "埃斯托伊村内步道"
        ]
      }
    },
    tips: [
      "春秋适合上午走户外。夏季把海滩和湿地的无遮阴路段放在清早，中午去阴凉处或博物馆。",
      "确定去荒岛的日期后就核对来回船班。若要走陆路，可查 Próximo 16 路去有桥相连的法鲁海滩。",
      "随身带身份证件，把行程和证件备份到离线可用的位置。按护照查入境要求，带银行卡和少量欧元零钱。",
      "湿地和海滩走标记路线与栈道，不攀踩沙丘；教堂有仪式时请保持安静。葡萄牙紧急电话是 112。"
    ],
    faq: [
      {
        question: "只有两小时选哪条？",
        answer: "从维拉拱门进老城，穿过座堂广场，再按开放时间选座堂或市立博物馆参观。"
      },
      {
        question: "不租车可以走完吗？",
        answer: "可以。两条市区路线步行即可，荒岛坐船，马林搭火车加出租车，埃斯托伊查 Vamus 巴士或预约出租车。"
      },
      {
        question: "带幼儿怎么选？",
        answer: "选花园和科学馆线，比较容易缩短路线，也可按科学馆午休和天气调整顺序。"
      },
      {
        question: "停航了怎么办？",
        answer: "可查 16 路去有桥相连的法鲁海滩。如果天气本身不适合去海边，就按开放时间改去老城或科学馆。"
      }
    ],
    sources: [
      "Próximo 16 路巴士",
      "葡萄牙旅游局法鲁指南"
    ]
  },
  de: {
    heading: "Faro-Reisekarte: fünf Routen ab dem Yachthafen",
    title: "Faro-Reisekarte | 5 Routen an der Algarve",
    description: "Wählen Sie fünf Routen ab Faro, von der Altstadt über die Ria Formosa bis nach Estoi. Planen Sie Stopps, Fahrzeiten und Rückfahrt.",
    intro: "Vom Yachthafen erreichen Sie die Altstadt und die Familienziele zu Fuß. Zum Vogelbeobachten fahren Sie ostwärts nach Olhão, zum Atlantik mit dem Boot auf die Ilha Deserta. Für einen Vormittag im Dorf geht es ins Landesinnere nach Estoi. Wählen Sie eine Route pro Halbtag und planen Sie bei Boot oder Bus zuerst die Rückfahrt.",
    caption: "Schematische Karte · nicht maßstabsgetreu",
    map: {
      area: "Faro und Umgebung",
      north: "Norden",
      faro: "Faro",
      lagoon: "Ria Formosa",
      ocean: "Atlantik",
      marim: "Olhão / Marim",
      estoi: "Estoi"
    },
    labels: {
      tips: "Reisetipps",
      faq: "Häufige Fragen",
      sources: "Fahrpläne und Quellen",
      visitMinutes: "Besuchsdauer in Minuten"
    },
    routes: {
      heritage: {
        name: "Kultur in der Altstadt",
        time: "2–3 Std. · zu Fuß",
        intro: "Vom Stadttor zum ehemaligen Kloster. Gut für einen ersten Besuch mit wenig Zeit.",
        stops: [
          {
            name: "Arco da Vila",
            minutes: "10–15",
            detail: "Morgens, 2–5 Min. zu Fuß vom Yachthafen. Der Durchgang im Freien ist frei zugänglich."
          },
          {
            name: "Kathedrale von Faro (Sé)",
            minutes: "35–60",
            detail: "Am Vormittag, 3–5 Min. zu Fuß. Eintritt für den Innenraum. Samstags endet der Besuch früher, sonntags sind keine touristischen Besuche möglich."
          },
          {
            name: "Stadtmuseum Faro",
            minutes: "45–60",
            detail: "Später am Vormittag, 2–5 Min. zu Fuß. Prüfen Sie Eintritt und Öffnungszeiten für das römische Mosaik. Bei Schließung bieten sich die Plätze der Vila Adentro an."
          }
        ],
        advice: "Die Runde lässt sich gut selbst gehen. Prüfen Sie den Zugang zum Turm der Sé; der Platz vor der Kathedrale ist frei zugänglich.",
        sources: [
          "Kathedrale von Faro",
          "Stadtmuseum"
        ]
      },
      wildlife: {
        name: "Vögel und Salzwiesen bei Marim",
        time: "3–4 Std. · ab/bis Faro",
        intro: "Für Spaziergänge und Vogelbeobachtung. Quinta de Marim liegt östlich von Olhão.",
        stops: [
          {
            name: "Umweltbildungszentrum Marim",
            minutes: "20–30",
            detail: "Morgens. 15–25 Min. im Zug nach Olhão, dann 10–15 Min. im Taxi ab Bahnhof, zuzüglich Wartezeit; mit dem Auto ab Faro 25–35 Min. Zugang und Eintritt beim Park prüfen."
          },
          {
            name: "Steg an den Salzwiesen",
            minutes: "15–25",
            detail: "5–15 Min. zu Fuß ab Zentrum. Bei Ebbe lässt sich der Schlick vom markierten Weg aus beobachten. Zugang während der Öffnungszeiten des Geländes."
          },
          {
            name: "Gezeitenmühle von Marim",
            minutes: "15–25",
            detail: "Weitere 5–15 Min. zu Fuß. Bei geschlossenem Innenraum lohnt der Blick von außen. Folgen Sie dem Rundweg zurück und planen Sie Zug oder Abholung."
          }
        ],
        advice: "Sie können den Weg selbst gehen. Bringen Sie ein Fernglas mit, halten Sie Abstand zu Vögeln und fragen Sie für Gruppen beim Park nach.",
        sources: [
          "Parkführer des ICNF",
          "Zugfahrplan CP"
        ]
      },
      coast: {
        name: "Vom Anleger zum Atlantik",
        time: "4–5 Std. · hin und zurück mit dem Boot",
        intro: "Ein Strandausflug ohne Auto. Von der Stadtmauer geht es zur vorgelagerten Ilha Deserta.",
        stops: [
          {
            name: "Anleger Porta Nova",
            minutes: "15–30",
            detail: "Morgens, 8–12 Min. zu Fuß vom Yachthafen. Früh ankommen und prüfen, ob Ihr Boot von diesem Anleger in Faro ablegt."
          },
          {
            name: "Anleger der Ilha Deserta",
            minutes: "10–15",
            detail: "Rund 45 Min. mit der Fähre oder 15 Min. mit dem Schnellboot. Vor dem Weitergehen die letzte Rückfahrt prüfen."
          },
          {
            name: "Strand der Ilha Deserta",
            minutes: "60–120",
            detail: "5–10 Min. über den Holzsteg zum Sand. Der Strand ist frei zugänglich. Beachten Sie die Beschilderung, meiden Sie die Dünen und gehen Sie denselben Weg zurück."
          }
        ],
        advice: "Wer eine bestimmte Abfahrt braucht, bucht direkt beim Betreiber. Für einen eigenen Inselbesuch reicht die Fähre; nehmen Sie Wasser und Sonnenschutz mit.",
        sources: [
          "Animaris-Fahrten",
          "Strand und Holzsteg"
        ]
      },
      family: {
        name: "Faro mit Kindern",
        time: "2½–3½ Std. · zu Fuß",
        intro: "Pause am Wasser, Experimente im Wissenschaftszentrum und Platz zum Spielen. Der Park ist bei geschlossenem Zentrum eine Alternative.",
        stops: [
          {
            name: "Jardim Manuel Bivar",
            minutes: "15–25",
            detail: "Morgens am Yachthafen. Kostenlose öffentliche Promenade für eine Pause vor dem Museumsbesuch."
          },
          {
            name: "Ciência Viva Algarve",
            minutes: "45–75",
            detail: "8–12 Min. zu Fuß. Eintritt erforderlich. Kommen Sie morgens zur Öffnung oder nach der Mittagspause. Montags geschlossen, im Winter gelten eigene Zeiten."
          },
          {
            name: "Jardim da Alameda João de Deus",
            minutes: "30–60",
            detail: "12–20 Min. zu Fuß. Planen Sie den Spielplatz für den schattigeren Nachmittag ein. Eintritt frei, bei verkürzten Öffnungszeiten auf die Schließzeit achten."
          }
        ],
        advice: "Prüfen Sie die Anmeldung für Workshops oder Gruppen. Rechnen Sie mit Kopfsteinpflaster und nehmen Sie mit Kinderwagen die Straßen außerhalb der Stadtmauer, um Stufen zu umgehen.",
        sources: [
          "Öffnungszeiten Ciência Viva",
          "Stadtpark Alameda"
        ]
      },
      countryside: {
        name: "Estoi und das Hinterland",
        time: "2½–4 Std. · ab/bis Faro",
        intro: "Von der Pfarrkirche durch den alten Dorfkern zum Palast. Ein Vormittag im Hinterland der Algarve.",
        stops: [
          {
            name: "Pfarrkirche von Estoi",
            minutes: "15–25",
            detail: "Morgens, 20–30 Min. ab Faro mit dem Auto oder mit Bus 65 nach Estoi. Starten Sie am frei zugänglichen Largo da Liberdade und fragen Sie bei der Gemeinde nach dem Eintritt in die Kirche."
          },
          {
            name: "Largo de Ossónoba",
            minutes: "15–25",
            detail: "3–8 Min. durch die alten Gassen. Der baumbestandene öffentliche Platz bietet sich für eine Pause an."
          },
          {
            name: "Palast von Estoi",
            minutes: "20–40",
            detail: "3–8 Min. zu Fuß. Der Palast wird als Hotel genutzt. Fragen Sie an der Rezeption nach Gartenbesuchen; alternativ sehen Sie sich den Bau von außen an."
          }
        ],
        advice: "Prüfen Sie die letzte Fahrt bei Vamus und vereinbaren Sie bei engen Anschlüssen ein Taxi. Die Ruinen von Milreu sind wegen Bauarbeiten vorübergehend geschlossen; prüfen Sie vor einem späteren Besuch die offizielle Mitteilung.",
        sources: [
          "Mitteilung zur Schließung von Milreu",
          "Vamus Algarve",
          "Pfarrgemeinde Estoi",
          "Pousada Palácio de Estoi",
          "Rundgang durch Estoi"
        ]
      }
    },
    tips: [
      "Im Frühjahr und Herbst morgens im Freien starten. Im Sommer ungeschützte Abschnitte früh gehen und mittags Schatten oder ein Museum suchen.",
      "Wenn die Insel ein Muss ist, prüfen Sie nach Wahl des Datums beide Fahrten. Der Próximo-Stadtbus 16 fährt zur Praia de Faro, der Alternative auf dem Landweg.",
      "Ausweis mitnehmen und Reiseplan sowie Dokumente offline sichern. Prüfen Sie die Einreisebedingungen für Ihren Pass und nehmen Sie eine Karte und etwas Euro-Bargeld mit.",
      "Bleiben Sie auf markierten Wegen und Stegen, schonen Sie die Dünen und respektieren Sie Gottesdienste. Die Notrufnummer in Portugal ist 112."
    ],
    faq: [
      {
        question: "Welche Route passt in zwei Stunden?",
        answer: "Gehen Sie durch den Arco da Vila zum Largo da Sé. Besuchen Sie je nach Öffnungszeiten die Kathedrale oder das Stadtmuseum."
      },
      {
        question: "Geht das ohne Auto?",
        answer: "Ja. Die beiden Stadtrouten sind zu Fuß machbar, zur Ilha Deserta fährt ein Boot. Nach Marim nehmen Sie Zug und Taxi, nach Estoi Vamus oder ein Taxi."
      },
      {
        question: "Welche Route eignet sich mit kleinen Kindern?",
        answer: "Die Garten- und Wissenschaftsroute lässt sich gut kürzen oder an Mittagspause und Wetter anpassen."
      },
      {
        question: "Was tun, wenn das Boot ausfällt?",
        answer: "Prüfen Sie Bus 16 zur Praia de Faro, die über eine Brücke erreichbar ist. Bei schlechtem Wetter bietet sich die Altstadt oder Ciência Viva während der Öffnungszeiten an."
      }
    ],
    sources: [
      "Próximo-Buslinie 16",
      "Faro und seine Altstadt"
    ]
  },
  es: {
    heading: "Mapa turístico de Faro: cinco rutas desde la marina",
    title: "Mapa turístico de Faro | 5 rutas por el Algarve",
    description: "Elige entre cinco rutas desde Faro, del casco antiguo a la Ría Formosa y Estoi. Organiza las visitas, los trayectos y la vuelta.",
    intro: "Desde la marina se llega a pie al casco antiguo y a los planes con niños. Para observar aves, ve al este, hacia Olhão; para ver el Atlántico, toma el barco a Ilha Deserta; para pasear por un pueblo del interior, ve a Estoi. Elige una ruta por media jornada y organiza la vuelta si dependes del barco o del autobús.",
    caption: "Mapa esquemático · sin escala",
    map: {
      area: "Faro y alrededores",
      north: "Norte",
      faro: "Faro",
      lagoon: "Ría Formosa",
      ocean: "Atlántico",
      marim: "Olhão / Marim",
      estoi: "Estoi"
    },
    labels: {
      tips: "Consejos de viaje",
      faq: "Preguntas frecuentes",
      sources: "Horarios y fuentes",
      visitMinutes: "Duración de la visita en minutos"
    },
    routes: {
      heritage: {
        name: "Patrimonio del casco antiguo",
        time: "2–3 h · a pie",
        intro: "De la puerta de la muralla al antiguo convento. Ideal para conocer Faro en poco tiempo.",
        stops: [
          {
            name: "Arco da Vila",
            minutes: "10–15",
            detail: "Por la mañana, a 2–5 min a pie de la marina. El paso exterior es gratuito."
          },
          {
            name: "Catedral de Faro (Sé)",
            minutes: "35–60",
            detail: "A media mañana, a 3–5 min a pie. El interior requiere entrada. La visita turística acaba antes los sábados y no se ofrece los domingos."
          },
          {
            name: "Museo Municipal de Faro",
            minutes: "45–60",
            detail: "A última hora de la mañana, a 2–5 min a pie. Comprueba horario y entrada para ver el mosaico romano. Si está cerrado, recorre las plazas de Vila Adentro."
          }
        ],
        advice: "Haz el recorrido por tu cuenta. Consulta los horarios de la catedral si quieres subir a la torre; la plaza es de acceso libre.",
        sources: [
          "Catedral de Faro",
          "Museo Municipal"
        ]
      },
      wildlife: {
        name: "Aves y marismas en Marim",
        time: "3–4 h · ida y vuelta desde Faro",
        intro: "Para caminar con calma y observar aves. La Quinta de Marim está al este de Olhão.",
        stops: [
          {
            name: "Centro de Educación Ambiental de Marim",
            minutes: "20–30",
            detail: "Por la mañana. Calcula 15–25 min en tren hasta Olhão y 10–15 min en taxi desde la estación, más la espera. En coche desde Faro, 25–35 min. Consulta al parque sobre el acceso y la entrada."
          },
          {
            name: "Pasarela de las marismas",
            minutes: "15–25",
            detail: "A 5–15 min a pie del centro. Con marea baja, observa el fango desde el camino señalizado. Se accede durante el horario de la finca."
          },
          {
            name: "Molino de mareas de Marim",
            minutes: "15–25",
            detail: "Otros 5–15 min a pie. Si el interior está cerrado, visita el exterior. Sigue el camino de la finca para volver y organiza el tren o la recogida."
          }
        ],
        advice: "Puedes recorrer el sendero por tu cuenta. Lleva prismáticos, mantén distancia de las aves y consulta al parque para visitas en grupo.",
        sources: [
          "Guía del ICNF",
          "Trenes CP"
        ]
      },
      coast: {
        name: "Del embarcadero al Atlántico",
        time: "4–5 h · ida y vuelta en barco",
        intro: "Un día de playa sin coche, desde la muralla hasta Ilha Deserta, una de las islas barrera de la ría.",
        stops: [
          {
            name: "Embarcadero de Porta Nova",
            minutes: "15–30",
            detail: "Por la mañana, a 8–12 min a pie desde la marina. Llega con tiempo y comprueba que tu barco sale de este muelle de Faro."
          },
          {
            name: "Embarcadero de Ilha Deserta",
            minutes: "10–15",
            detail: "Calcula unos 45 min en ferry o 15 min en lancha rápida. Confirma la última vuelta antes de dejar el muelle."
          },
          {
            name: "Playa de Ilha Deserta",
            minutes: "60–120",
            detail: "Camina 5–10 min por la pasarela hasta la arena. Playa de acceso libre. Respeta las señales, evita pisar las dunas y vuelve por el mismo camino."
          }
        ],
        advice: "Reserva directamente con el operador si necesitas una salida concreta. El ferry basta para visitar la isla por tu cuenta; lleva agua y protección solar.",
        sources: [
          "Barcos de Animaris",
          "Playa y pasarela"
        ]
      },
      family: {
        name: "Faro con niños",
        time: "2½–3½ h · a pie",
        intro: "Una pausa junto al agua, experimentos y espacio para jugar. El parque es un buen plan alternativo si el centro está cerrado.",
        stops: [
          {
            name: "Jardín Manuel Bivar",
            minutes: "15–25",
            detail: "Por la mañana, junto a la marina. Paseo público y gratuito donde descansar antes del museo."
          },
          {
            name: "Centro Ciência Viva del Algarve",
            minutes: "45–75",
            detail: "A 8–12 min a pie. Requiere entrada; ve al abrir por la mañana o tras la pausa del mediodía. Cierra los lunes y tiene horario de invierno."
          },
          {
            name: "Jardín Alameda João de Deus",
            minutes: "30–60",
            detail: "A 12–20 min a pie. Deja el parque infantil para la tarde, cuando haya sombra. El jardín es gratuito; consulta el cierre los días de horario reducido."
          }
        ],
        advice: "Comprueba si necesitas reservar para talleres o grupos. Con carrito, calcula algo más de tiempo por el adoquinado y rodea la muralla para evitar escalones.",
        sources: [
          "Horarios de Ciência Viva",
          "Jardín Alameda"
        ]
      },
      countryside: {
        name: "Estoi y el interior rural",
        time: "2½–4 h · ida y vuelta desde Faro",
        intro: "De la iglesia al núcleo antiguo y al palacio. Una mañana de plazas y calles de pueblo en el interior del Algarve.",
        stops: [
          {
            name: "Iglesia parroquial de Estoi",
            minutes: "15–25",
            detail: "Por la mañana, a 20–30 min en coche de Faro o con el autobús 65 hasta Estoi. Empieza en Largo da Liberdade, de acceso libre, y pregunta en la parroquia si se puede entrar."
          },
          {
            name: "Largo de Ossónoba",
            minutes: "15–25",
            detail: "A 3–8 min a pie por las calles del pueblo. En esta plaza pública arbolada puedes hacer una pausa."
          },
          {
            name: "Palacio de Estoi",
            minutes: "20–40",
            detail: "A 3–8 min a pie. El palacio funciona como hotel. Pregunta en recepción si puedes visitar los jardines; si no, contempla el exterior."
          }
        ],
        advice: "Consulta el último autobús de Vamus y concierta un taxi si los horarios son justos. Las ruinas de Milreu están cerradas temporalmente por obras; consulta el aviso oficial antes de organizar una visita futura.",
        sources: [
          "Aviso de cierre de Milreu",
          "Vamus Algarve",
          "Parroquia de Estoi",
          "Pousada Palácio de Estoi",
          "Itinerario a pie por Estoi"
        ]
      }
    },
    tips: [
      "En primavera y otoño, empieza al aire libre por la mañana. En verano, recorre temprano los tramos expuestos y pasa el mediodía a la sombra o en un museo.",
      "Si la isla es imprescindible, confirma ida y vuelta en cuanto elijas la fecha. El autobús urbano 16 de Próximo sirve Praia de Faro, una alternativa por tierra.",
      "Lleva identificación y guarda copias sin conexión del itinerario y los documentos. Consulta las condiciones de entrada para tu pasaporte y lleva tarjeta y algo de efectivo en euros.",
      "Usa senderos y pasarelas señalizados, protege las dunas y respeta el culto en las iglesias. En caso de emergencia en Portugal, llama al 112."
    ],
    faq: [
      {
        question: "¿Qué ruta cabe en dos horas?",
        answer: "Empieza en Arco da Vila, pasa por Largo da Sé y elige la catedral o el Museo Municipal según sus horarios."
      },
      {
        question: "¿Se pueden hacer las rutas sin coche?",
        answer: "Sí. Haz las dos rutas urbanas a pie y toma un barco a Ilha Deserta. Para Marim combina tren y taxi, y para Estoi consulta Vamus o reserva taxi."
      },
      {
        question: "¿Qué ruta conviene con niños pequeños?",
        answer: "La de jardines y ciencia se puede acortar o reordenar según la pausa del centro y el tiempo que haga."
      },
      {
        question: "¿Qué hago si se cancela el barco?",
        answer: "Consulta el autobús 16 a Praia de Faro, accesible por puente. Si hace mal tiempo, ve al casco antiguo o a Ciência Viva durante sus horarios de apertura."
      }
    ],
    sources: [
      "Autobús 16 de Próximo",
      "Faro y su casco antiguo"
    ]
  },
  fr: {
    heading: "Carte touristique de Faro : cinq circuits depuis la marina",
    title: "Carte touristique de Faro | 5 circuits en Algarve",
    description: "Choisissez cinq circuits depuis Faro, de la vieille ville à la Ria Formosa et à Estoi. Préparez vos visites, les trajets et le retour.",
    intro: "Depuis la marina, rejoignez à pied la vieille ville ou les étapes en famille. Observez les oiseaux à l’est d’Olhão, gagnez l’Atlantique en bateau vers Ilha Deserta ou découvrez le village d’Estoi dans l’arrière-pays. Choisissez un circuit par demi-journée et prévoyez d’abord le retour si vous prenez le bateau ou le bus.",
    caption: "Carte schématique · sans échelle",
    map: {
      area: "Faro et ses environs",
      north: "Nord",
      faro: "Faro",
      lagoon: "Ria Formosa",
      ocean: "Atlantique",
      marim: "Olhão / Marim",
      estoi: "Estoi"
    },
    labels: {
      tips: "Conseils de voyage",
      faq: "Questions fréquentes",
      sources: "Horaires et sources",
      visitMinutes: "Temps de visite en minutes"
    },
    routes: {
      heritage: {
        name: "Patrimoine de la vieille ville",
        time: "2–3 h · à pied",
        intro: "De la porte des remparts à l’ancien couvent, pour une première découverte de Faro en peu de temps.",
        stops: [
          {
            name: "Arco da Vila",
            minutes: "10–15",
            detail: "Le matin, à 2–5 min à pied de la marina. Le passage extérieur est en accès libre."
          },
          {
            name: "Cathédrale de Faro (Sé)",
            minutes: "35–60",
            detail: "En milieu de matinée, à 3–5 min à pied. Intérieur payant. Fin des visites plus tôt le samedi, pas de visite touristique le dimanche."
          },
          {
            name: "Musée municipal de Faro",
            minutes: "45–60",
            detail: "En fin de matinée, à 2–5 min à pied. Vérifiez horaires et billets pour voir la mosaïque romaine. En cas de fermeture, parcourez les places de la Vila Adentro."
          }
        ],
        advice: "Le circuit se fait en autonomie. Vérifiez les conditions d’accès à la tour de la cathédrale; le parvis est en accès libre.",
        sources: [
          "Cathédrale de Faro",
          "Musée municipal"
        ]
      },
      wildlife: {
        name: "Oiseaux et marais à Marim",
        time: "3–4 h · aller-retour depuis Faro",
        intro: "Pour marcher au calme et observer les oiseaux. La Quinta de Marim est à l’est d’Olhão.",
        stops: [
          {
            name: "Centre d’éducation à l’environnement de Marim",
            minutes: "20–30",
            detail: "Le matin. Comptez 15–25 min de train jusqu’à Olhão, puis 10–15 min de taxi depuis la gare, hors attente; 25–35 min en voiture depuis Faro. Vérifiez l’accès et l’entrée auprès du parc."
          },
          {
            name: "Passerelle des marais salés",
            minutes: "15–25",
            detail: "À 5–15 min à pied du centre. À marée basse, observez la vase découverte depuis le sentier balisé. Accès aux heures d’ouverture du domaine."
          },
          {
            name: "Moulin à marée de Marim",
            minutes: "15–25",
            detail: "Encore 5–15 min à pied. Si l’intérieur est fermé, observez l’extérieur. Suivez le chemin du domaine au retour et prévoyez le train ou un véhicule."
          }
        ],
        advice: "Parcourez le sentier en autonomie. Prenez des jumelles, gardez vos distances avec les oiseaux et renseignez-vous auprès du parc pour une visite de groupe.",
        sources: [
          "Guide de l’ICNF",
          "Trains CP"
        ]
      },
      coast: {
        name: "Du quai à l’Atlantique",
        time: "4–5 h · aller-retour en bateau",
        intro: "Une sortie plage sans voiture, depuis les remparts jusqu’à Ilha Deserta, une île-barrière de la lagune.",
        stops: [
          {
            name: "Embarcadère de Porta Nova",
            minutes: "15–30",
            detail: "Le matin, à 8–12 min à pied de la marina. Arrivez en avance et vérifiez que le billet indique bien ce quai de Faro."
          },
          {
            name: "Embarcadère d’Ilha Deserta",
            minutes: "10–15",
            detail: "Comptez environ 45 min en ferry ou 15 min en bateau rapide. Vérifiez le dernier retour avant de quitter le quai."
          },
          {
            name: "Plage d’Ilha Deserta",
            minutes: "60–120",
            detail: "À 5–10 min à pied par la passerelle. La plage est en accès libre. Respectez les panneaux, évitez les dunes et revenez par le même chemin."
          }
        ],
        advice: "Réservez directement si vous tenez à un départ précis. Le ferry suffit pour visiter l’île en autonomie; prenez de l’eau et une protection solaire.",
        sources: [
          "Traversées Animaris",
          "Plage et passerelle"
        ]
      },
      family: {
        name: "Faro avec des enfants",
        time: "2 h 30–3 h 30 · à pied",
        intro: "Une pause au bord de l’eau, des expériences et un espace de jeux. Le jardin offre une solution si le centre est fermé.",
        stops: [
          {
            name: "Jardin Manuel Bivar",
            minutes: "15–25",
            detail: "Le matin, près de la marina. Promenade publique gratuite pour une pause avant la visite du musée."
          },
          {
            name: "Centre Ciência Viva de l’Algarve",
            minutes: "45–75",
            detail: "À 8–12 min à pied. Entrée payante; arrivez à l’ouverture ou après la pause du midi. Fermé le lundi; horaires d’hiver spécifiques."
          },
          {
            name: "Jardin de l’Alameda João de Deus",
            minutes: "30–60",
            detail: "À 12–20 min à pied. Gardez l’aire de jeux pour l’après-midi lorsqu’il y a de l’ombre. Jardin gratuit; vérifiez l’heure de fermeture les jours à horaires réduits."
          }
        ],
        advice: "Vérifiez les réservations pour les ateliers et les groupes. Avec une poussette, prévoyez du temps sur les pavés et contournez les remparts pour éviter les marches.",
        sources: [
          "Horaires du Ciência Viva",
          "Jardin de l’Alameda"
        ]
      },
      countryside: {
        name: "Estoi et l’arrière-pays",
        time: "2 h 30–4 h · aller-retour depuis Faro",
        intro: "De l’église aux ruelles anciennes puis au palais. Une matinée sur les places et dans les rues d’un village de l’intérieur de l’Algarve.",
        stops: [
          {
            name: "Église paroissiale d’Estoi",
            minutes: "15–25",
            detail: "Le matin, à 20–30 min en voiture de Faro ou en bus 65 jusqu’à Estoi. Commencez au Largo da Liberdade, en accès libre, et demandez à la paroisse si l’église se visite."
          },
          {
            name: "Largo de Ossónoba",
            minutes: "15–25",
            detail: "À 3–8 min à pied par les ruelles anciennes. Cette place publique arborée se prête à une pause."
          },
          {
            name: "Palais d’Estoi",
            minutes: "20–40",
            detail: "À 3–8 min à pied. Le palais abrite aujourd’hui un hôtel. Demandez à la réception si les jardins sont ouverts aux visiteurs; sinon, admirez l’extérieur."
          }
        ],
        advice: "Vérifiez le dernier bus Vamus et prévoyez un taxi si les horaires sont serrés. Les ruines de Milreu sont temporairement fermées pour travaux; consultez l’avis officiel avant de prévoir une visite ultérieure.",
        sources: [
          "Fermeture temporaire de Milreu",
          "Vamus Algarve",
          "Paroisse d’Estoi",
          "Pousada Palácio de Estoi",
          "Circuit à pied dans Estoi"
        ]
      }
    },
    tips: [
      "Au printemps et en automne, commencez dehors le matin. En été, prévoyez les portions exposées tôt, puis faites une pause à l’ombre ou dans un musée à midi.",
      "Si l’île est incontournable, confirmez l’aller et le retour dès que vous choisissez la date. Le bus urbain 16 de Próximo dessert Praia de Faro, une solution par la route.",
      "Emportez une pièce d’identité et gardez des copies hors ligne des documents et de l’itinéraire. Vérifiez les conditions d’entrée liées à votre passeport et prenez une carte et quelques euros.",
      "Restez sur les sentiers et passerelles balisés, préservez les dunes et respectez les offices. En cas d’urgence au Portugal, composez le 112."
    ],
    faq: [
      {
        question: "Quel circuit choisir avec deux heures sur place ?",
        answer: "Entrez par l’Arco da Vila, traversez le Largo da Sé et visitez la cathédrale ou le musée municipal selon les horaires."
      },
      {
        question: "Peut-on faire les circuits sans voiture ?",
        answer: "Oui. Les deux circuits urbains se font à pied et Ilha Deserta en bateau. Combinez train et taxi pour Marim, et prenez Vamus ou un taxi pour Estoi."
      },
      {
        question: "Quel circuit convient aux jeunes enfants ?",
        answer: "Le circuit des jardins et du centre scientifique se raccourcit facilement; adaptez l’ordre à la pause du midi et à la météo."
      },
      {
        question: "Et si le bateau est annulé ?",
        answer: "Consultez le bus 16 pour Praia de Faro, accessible par un pont. Par mauvais temps, optez pour la vieille ville ou Ciência Viva aux heures d’ouverture."
      }
    ],
    sources: [
      "Bus 16 de Próximo",
      "Faro et sa vieille ville"
    ]
  },
  nl: {
    heading: "Toeristische kaart van Faro: vijf routes vanaf de jachthaven",
    title: "Toeristische kaart Faro | 5 routes in de Algarve",
    description: "Kies uit vijf routes vanaf Faro, van de oude stad tot de Ria Formosa en Estoi. Plan je stops, reistijd en terugreis.",
    intro: "Vanaf de jachthaven loop je naar de oude stad en naar de haltes voor gezinnen. Voor vogels ga je oostwaarts naar Olhão, voor de Atlantische kust vaar je naar Ilha Deserta en voor oude dorpsstraten reis je landinwaarts naar Estoi. Kies één route per dagdeel en regel eerst de terugreis als je de boot of bus nodig hebt.",
    caption: "Schematische kaart · niet op schaal",
    map: {
      area: "Faro en omgeving",
      north: "Noord",
      faro: "Faro",
      lagoon: "Ria Formosa",
      ocean: "Atlantische Oceaan",
      marim: "Olhão / Marim",
      estoi: "Estoi"
    },
    labels: {
      tips: "Reistips",
      faq: "Veelgestelde vragen",
      sources: "Dienstregelingen en bronnen",
      visitMinutes: "Bezoektijd in minuten"
    },
    routes: {
      heritage: {
        name: "Erfgoed in de oude stad",
        time: "2–3 uur · te voet",
        intro: "Van stadspoort tot voormalig klooster. Een kennismaking met Faro als je weinig tijd hebt.",
        stops: [
          {
            name: "Arco da Vila",
            minutes: "10–15",
            detail: "In de ochtend, 2–5 min lopen vanaf de jachthaven. De doorgang buiten is gratis toegankelijk."
          },
          {
            name: "Kathedraal van Faro (Sé)",
            minutes: "35–60",
            detail: "Halverwege de ochtend, 3–5 min lopen. Voor binnen heb je een kaartje nodig. Zaterdag eindigt bezoek eerder en op zondag zijn er geen toeristische bezoeken."
          },
          {
            name: "Gemeentemuseum van Faro",
            minutes: "45–60",
            detail: "Later in de ochtend, 2–5 min lopen. Controleer toegang en openingstijden voor het Romeinse mozaïek. Bij sluiting kun je de pleinen van Vila Adentro bekijken."
          }
        ],
        advice: "Loop op eigen gelegenheid. Controleer de toegang als je de toren wilt beklimmen; het plein bij de kathedraal is vrij toegankelijk.",
        sources: [
          "Kathedraal van Faro",
          "Gemeentemuseum"
        ]
      },
      wildlife: {
        name: "Vogels en kwelders in Marim",
        time: "3–4 uur · heen en terug vanaf Faro",
        intro: "Voor wie rustig wil wandelen en vogels wil kijken. Quinta de Marim ligt ten oosten van Olhão.",
        stops: [
          {
            name: "Milieueducatiecentrum Marim",
            minutes: "20–30",
            detail: "In de ochtend. Reken op 15–25 min met de trein naar Olhão en daarna 10–15 min per taxi vanaf het station, plus wachttijd. Vanaf Faro met de auto 25–35 min. Vraag het park naar toegang en kaartjes."
          },
          {
            name: "Vlonderpad langs de kwelder",
            minutes: "15–25",
            detail: "Vanaf het centrum 5–15 min lopen. Kijk bij laagwater vanaf het gemarkeerde pad naar de drooggevallen slikken. Toegang tijdens openingstijden van het terrein."
          },
          {
            name: "Getijdenmolen van Marim",
            minutes: "15–25",
            detail: "Nog 5–15 min lopen. Is de molen dicht, bekijk dan de buitenkant. Volg het wandelpad terug en regel vooraf vervoer of een trein terug."
          }
        ],
        advice: "Wandel op eigen gelegenheid. Neem een verrekijker mee, houd afstand van vogels en informeer bij het park naar groepsbezoek.",
        sources: [
          "Parkgids van het ICNF",
          "Treinen CP"
        ]
      },
      coast: {
        name: "Van de kade naar de Atlantische Oceaan",
        time: "4–5 uur · retour per boot",
        intro: "Een stranduitstap zonder auto, vanaf de stadsmuur naar Ilha Deserta, een van de eilanden die de lagune afschermen.",
        stops: [
          {
            name: "Aanlegsteiger Porta Nova",
            minutes: "15–30",
            detail: "In de ochtend, 8–12 min lopen vanaf de jachthaven. Kom op tijd en controleer of de boot vanaf deze steiger in Faro vertrekt."
          },
          {
            name: "Aanlegsteiger Ilha Deserta",
            minutes: "10–15",
            detail: "Reken op circa 45 min met de veerboot of 15 min met de snelboot. Controleer je laatste terugvaart voordat je verder loopt."
          },
          {
            name: "Strand van Ilha Deserta",
            minutes: "60–120",
            detail: "Volg het vlonderpad 5–10 min naar het strand. Het strand is gratis toegankelijk. Volg de borden, blijf uit de duinen en keer langs dezelfde weg terug."
          }
        ],
        advice: "Reserveer rechtstreeks bij de aanbieder als je een specifieke afvaart nodig hebt. Met de veerboot kun je de rest zelfstandig doen; neem water en zonbescherming mee.",
        sources: [
          "Afvaarten Animaris",
          "Strand en vlonderpad"
        ]
      },
      family: {
        name: "Faro met kinderen",
        time: "2½–3½ uur · te voet",
        intro: "Pauze bij het water, proefjes en ruimte om te spelen. De tuin is een handige uitwijkmogelijkheid als het centrum dicht is.",
        stops: [
          {
            name: "Jardim Manuel Bivar",
            minutes: "15–25",
            detail: "In de ochtend naast de jachthaven. Gratis openbare promenade voor een pauze vóór het museumbezoek."
          },
          {
            name: "Ciência Viva Algarve",
            minutes: "45–75",
            detail: "8–12 min lopen. Koop een toegangsbewijs en kom vroeg of na de middagpauze. Maandag gesloten; aparte wintertijden."
          },
          {
            name: "Jardim da Alameda João de Deus",
            minutes: "30–60",
            detail: "12–20 min lopen. Bewaar de speeltuin voor de namiddag als er schaduw is. De tuin is gratis; controleer de sluitingstijd op dagen met kortere openingstijden."
          }
        ],
        advice: "Controleer reserveringsvoorwaarden voor workshops of groepen. Houd met een buggy rekening met keien en gebruik de straten buiten de muur om treden te vermijden.",
        sources: [
          "Openingstijden Ciência Viva",
          "Alamedatuin"
        ]
      },
      countryside: {
        name: "Estoi en het platteland",
        time: "2½–4 uur · heen en terug vanaf Faro",
        intro: "Van de parochiekerk door de oude dorpskern naar het paleis. Een ochtend op de pleinen en in de straten van het binnenland van de Algarve.",
        stops: [
          {
            name: "Parochiekerk van Estoi",
            minutes: "15–25",
            detail: "In de ochtend, 20–30 min rijden vanaf Faro of met bus 65 naar Estoi. Begin op het vrij toegankelijke Largo da Liberdade en vraag de parochie of je de kerk in kunt."
          },
          {
            name: "Largo de Ossónoba",
            minutes: "15–25",
            detail: "3–8 min lopen door de oude dorpsstraten. Het openbare plein met bomen is een goede plek voor een pauze."
          },
          {
            name: "Paleis van Estoi",
            minutes: "20–40",
            detail: "3–8 min lopen. Het paleis is nu een hotel. Vraag de receptie of je de tuinen mag bezoeken; anders kun je het gebouw van buiten bekijken."
          }
        ],
        advice: "Controleer de laatste Vamus-bus en regel een taxi als de aansluiting krap is. De ruïnes van Milreu zijn tijdelijk gesloten vanwege werkzaamheden. Bekijk de officiële melding voordat je een later bezoek plant.",
        sources: [
          "Melding over de sluiting van Milreu",
          "Vamus Algarve",
          "Parochie Estoi",
          "Pousada Palácio de Estoi",
          "Wandelroute door Estoi"
        ]
      }
    },
    tips: [
      "Begin in de lente en herfst ’s ochtends buiten. Wandel in de zomer vroeg op plekken zonder schaduw en zoek rond de middag een schaduwplek of museum op.",
      "Is de eilandtocht belangrijk? Controleer de heen- en terugvaart zodra je een datum kiest. Stadsbus 16 van Próximo gaat naar Praia de Faro, een alternatief over land.",
      "Neem identificatie mee en sla kopieën van je documenten en reisplan offline op. Controleer de inreisregels voor je paspoort en neem een betaalkaart en wat euro’s contant mee.",
      "Blijf op gemarkeerde paden en vlonders, spaar de duinen en respecteer kerkdiensten. Bel 112 voor noodgevallen in Portugal."
    ],
    faq: [
      {
        question: "Welke route kan ik in twee uur doen?",
        answer: "Loop via Arco da Vila naar Largo da Sé en kies de kathedraal of het gemeentemuseum op basis van de openingstijden."
      },
      {
        question: "Kan ik de routes doen zonder auto?",
        answer: "Ja. De stadsroutes doe je te voet en de Ilha Deserta per boot. Naar Marim neem je trein en taxi; naar Estoi een bus van Vamus of een taxi."
      },
      {
        question: "Welke route werkt goed met kleine kinderen?",
        answer: "De route langs de tuinen en het wetenschapscentrum is makkelijk in te korten of aan te passen aan de middagpauze en het weer."
      },
      {
        question: "Wat als de boot niet vaart?",
        answer: "Kijk naar bus 16 naar Praia de Faro, dat via een brug bereikbaar is. Kies bij slecht weer de oude stad of Ciência Viva tijdens openingstijden."
      }
    ],
    sources: [
      "Próximo bus 16",
      "Faro en de oude stad"
    ]
  }
};
