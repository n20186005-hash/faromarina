// Topic (long-tail) pages for Faro Marina.
// These target specific search intents (parking, boat trips, old-town walk).
// Content covers all seven site languages. Each topic has its own slug per language.

export type Lang = 'en' | 'pt' | 'de' | 'es' | 'fr' | 'nl' | 'zh';

export type TopicSection = { heading: string; body: string };
export type TopicFaq = { q: string; a: string };

export interface TopicContent {
  slug: Record<Lang, string>;
  title: Record<Lang, string>;
  intro: Record<Lang, string>;
  sections: Record<Lang, TopicSection[]>;
  faq: Record<Lang, TopicFaq[]>;
}

export const TOPICS: TopicContent[] = [
  {
    slug: { en: 'parking', pt: 'estacionamento', de: 'parken', es: 'aparcamiento', fr: 'stationnement', nl: 'parkeren', zh: 'parking' },
    title: {
      en: 'Parking near Faro Marina',
      pt: 'Estacionamento perto da Marina de Faro',
      de: 'Parken in der Nähe der Marina de Faro',
      es: 'Aparcamiento cerca de la Marina de Faro',
      fr: 'Stationnement près de la Marina de Faro',
      nl: 'Parkeren bij de Marina de Faro',
      zh: '法鲁码头附近停车',
    },
    intro: {
      en: 'Where to leave the car when you visit Faro Marina (Doca de Faro) — from blue-zone street parking to public car parks and the covered underground lot near the Old Town.',
      pt: 'Onde deixar o carro ao visitar a Marina de Faro (Doca de Faro) — da Zona Azul na rua aos parques públicos e ao parque subterrâneo coberto perto da Cidade Velha.',
      de: 'Wo Sie das Auto beim Besuch der Marina de Faro (Doca de Faro) abstellen — von der Blauen Zone am Straßenrand über öffentliche Parkplätze bis zur überdachten Tiefgarage nahe der Altstadt.',
      es: 'Dónde dejar el coche al visitar la Marina de Faro (Doca de Faro) — de la Zona Azul en la calle a los aparcamientos públicos y el parking subterráneo cubierto cerca del casco antiguo.',
      fr: 'Où garer la voiture lors de votre visite à la Marina de Faro (Doca de Faro) — de la zone bleue en bordure de rue aux parkings publics et au parking souterrain couvert près de la vieille ville.',
      nl: 'Waar je de auto laat bij een bezoek aan de Marina de Faro (Doca de Faro) — van de blauwe zone aan de straat tot openbare parkeerterreinen en de overdekte ondergrondse garage bij de oude stad.',
      zh: '参观法鲁码头（Doca de Faro）时把车停在哪里——从路边蓝区到公共停车场，再到老城附近有顶棚的地下车库。',
    },
    sections: {
      en: [
        { heading: 'Blue Zone (time-limited street parking)', body: 'The streets and squares along the marina use Faro’s Blue Zone (Zona Azul) — on-street bays where you buy and display a ticket (pay by meter, app or the paper ticket). It is time-limited, so it suits a short visit, a coffee or a boat-trip embarkation rather than a full day.' },
        { heading: 'Open-air public car parks', body: 'Larger open-air public car parks sit on the marina outskirts and beside the railway line. They are better for longer stays and fill up last, but offer little shade in summer. A short, flat walk brings you back to the waterfront.' },
        { heading: 'Underground car park near the Old Town', body: 'A covered, cooler underground car park is located at the Old Town entrance. It is charged by the hour, easier with luggage, and keeps the car out of the midday sun. It is the most convenient option if you plan to combine the marina with the historic centre.' },
        { heading: 'Drop-off, access and a practical note', body: 'A short-stay drop-off zone sits at the marina entrance for taxis and passenger pick-up/drop-off. Navigate to Praça Dom Francisco Gomes, 8000-168 Faro; the marina is well signed from the A22 / IC4. In peak season (summer, festival weekends) spaces fill early — arriving before mid-morning or using public transport avoids the hunt. Rates and time limits can change, so confirm the on-site signs.' },
      ],
      pt: [
        { heading: 'Zona Azul (estacionamento de duração limitada na rua)', body: 'As ruas e praças junto à marina usam a Zona Azul de Faro — lugares na via pública onde se compra e expõe um bilhete (pagamento por parquímetro, app ou o bilhete de papel). Tem duração limitada, pelo que convém a uma visita curta, um café ou a embarque num passeio de barco, em vez de um dia inteiro.' },
        { heading: 'Parques de estacionamento ao ar livre', body: 'Parques públicos ao ar livre maiores ficam na saída da marina e junto à linha ferroviária. São melhores para estadias longas e esgotam por último, mas oferecem pouca sombra no verão. Uma caminhada curta e plana devolve-o à frente de rio.' },
        { heading: 'Parque subterrâneo perto da Cidade Velha', body: 'Um parque subterrâneo coberto e mais fresco fica na entrada da Cidade Velha. É pago por hora, mais fácil com bagagem e guarda o carro do sol do meio-dia. É a opção mais conveniente se pretende unir a marina ao centro histórico.' },
        { heading: 'Drop-off, acesso e uma nota prática', body: 'Uma zona de largada de curta duração fica à entrada da marina para táxis e deixadas/levantamentos de passageiros. Navegue até Praça Dom Francisco Gomes, 8000-168 Faro; a marina está bem sinalizada a partir da A22 / IC4. Em alta temporada (verão, fins de semana de festa) os lugares esgotam cedo — chegar antes do meio da manhã ou usar transporte público evita a procura. As tarifas e os limites de tempo podem mudar, por isso confirme os sinais no local.' },
      ],
      de: [
        { heading: 'Blaue Zone (zeitlich begrenztes Straßenparken)', body: 'Die Straßen und Plätze entlang der Marina nutzen die Blaue Zone von Faro (Zona Azul) — Parkbuchten am Straßenrand, an denen Sie ein Ticket kaufen und sichtbar ablegen (per Parkuhr, App oder Papierticket). Sie ist zeitlich begrenzt und eignet sich daher eher für einen kurzen Besuch, einen Kaffee oder das Einschiffen zu einer Bootsfahrt als für den ganzen Tag.' },
        { heading: 'Öffentliche Parkplätze im Freien', body: 'Größere öffentliche Parkplätze im Freien liegen am Rand der Marina und neben der Bahnlinie. Sie eignen sich besser für längere Aufenthalte und füllen sich zuletzt, bieten im Sommer aber wenig Schatten. Ein kurzer, ebener Weg führt zurück zum Wasser.' },
        { heading: 'Unterirdische Tiefgarage nahe der Altstadt', body: 'Eine überdachte, kühlere Tiefgarage befindet sich am Eingang der Altstadt. Sie wird stundenweise berechnet, ist mit Gepäck bequemer und schützt das Auto vor der Mittagssonne. Das ist die bequemste Option, wenn Sie die Marina mit dem historischen Zentrum verbinden möchten.' },
        { heading: 'Absetzzonen, Anfahrt und ein praktischer Hinweis', body: 'Eine kurzzeitige Absetzzone liegt am Marinaeingang für Taxis und Ein- und Ausstieg von Fahrgästen. Navigieren Sie zu Praça Dom Francisco Gomes, 8000-168 Faro; die Marina ist ab der A22 / IC4 gut ausgeschildert. In der Hauptsaison (Sommer, Festivalwochenenden) sind die Plätze früh belegt — eine Ankunft vor dem Vormittag oder die Nutzung von öffentlichen Verkehrsmitteln vermeidet die Suche. Tarife und Zeitbegrenzungen können sich ändern, achten Sie also auf die Hinweise vor Ort.' },
      ],
      es: [
        { heading: 'Zona Azul (estacionamiento de duración limitada en la calle)', body: 'Las calles y plazas junto a la marina utilizan la Zona Azul de Faro — plazas en la vía pública donde se compra y expone un ticket (pago por parquímetro, app o el billete de papel). Tiene duración limitada, por lo que conviene para una visita corta, un café o el embarque en una excursión en barco, en lugar de un día entero.' },
        { heading: 'Aparcamientos públicos al aire libre', body: 'Grandes aparcamientos públicos al aire libre se encuentran en la salida de la marina y junto a la línea ferroviaria. Son mejores para estancias largas y se llenan los últimos, pero ofrecen poca sombra en verano. Un corto paseo llano lo devuelve al frente marítimo.' },
        { heading: 'Parking subterráneo cerca del casco antiguo', body: 'Un parking subterráneo cubierto y más fresco está en la entrada del casco antiguo. Se cobra por hora, es más fácil con equipaje y protege el coche del sol del mediodía. Es la opción más conveniente si planea unir la marina con el centro histórico.' },
        { heading: 'Zona de dejada y recogida, acceso y una nota práctica', body: 'Una zona de dejada y recogida de corta duración está a la entrada de la marina para taxis y subida y bajada de pasajeros. Navegue hasta Praça Dom Francisco Gomes, 8000-168 Faro; la marina está bien señalizada desde la A22 / IC4. En temporada alta (verano, fines de semana de fiesta) las plazas se ocupan pronto — llegar antes del mediodía o usar transporte público evita la búsqueda. Las tarifas y los límites de tiempo pueden cambiar, por lo que confirme los carteles in situ.' },
      ],
      fr: [
        { heading: 'Zone bleue (stationnement de durée limitée en bord de rue)', body: 'Les rues et places le long de la marina utilisent la zone bleue de Faro (Zona Azul) — des places en bordure de voirie où vous achetez et exposez un ticket (par horodateur, application ou ticket papier). Elle est à durée limitée, donc adaptée à une courte visite, un café ou l’embarquement pour une promenade en bateau plutôt qu’à la journée entière.' },
        { heading: 'Parkings publics en plein air', body: 'De plus grands parkings publics en plein air se trouvent en périphérie de la marina et près de la ligne de chemin de fer. Ils conviennent mieux aux longs séjours et se remplissent en dernier, mais offrent peu d’ombre en été. Une courte promenade plane ramène au front de mer.' },
        { heading: 'Parking souterrain couvert près de la vieille ville', body: 'Un parking souterrain couvert et plus frais se trouve à l’entrée de la vieille ville. Il est payant à l’heure, plus pratique avec des bagages et protège la voiture du soleil de midi. C’est l’option la plus commode si vous souhaitez combiner la marina avec le centre historique.' },
        { heading: 'Dépose-minute, accès et une note pratique', body: 'Une zone de dépose-minute se trouve à l’entrée de la marina pour les taxis et la prise en charge des passagers. Naviguez jusqu’à Praça Dom Francisco Gomes, 8000-168 Faro ; la marina est bien signalée depuis l’A22 / IC4. En haute saison (été, week-ends de fête), les places se remplissent tôt — arriver avant le milieu de matinée ou utiliser les transports en commun évite les recherches. Les tarifs et les durées limites peuvent changer, vérifiez donc les panneaux sur place.' },
      ],
      nl: [
        { heading: 'Blauwe zone (tijdelijk parkeren langs de straat)', body: 'De straten en pleinen langs de marina gebruiken de blauwe zone van Faro (Zona Azul) — parkeervakken aan de straatkant waar u een ticket koopt en zichtbaar neerlegt (bij parkeermeter, app of het papierticket). De tijd is beperkt, dus het is geschikt voor een kort bezoek, een koffie of het inschepen voor een boottocht, niet voor de hele dag.' },
        { heading: 'Openbare parkeerterreinen in de open lucht', body: 'Grotere openbare parkeerterreinen in de open lucht liggen aan de rand van de marina en naast het spoor. Ze zijn beter voor langere verblijven en vullen als laatste, maar bieden weinig schaduw in de zomer. Een korte, vlakke wandeling brengt u terug naar het water.' },
        { heading: 'Ondergrondse garage bij de oude stad', body: 'Een overdekte, koelere ondergrondse garage ligt bij de ingang van de oude stad. Hij wordt per uur berekend, is makkelijker met bagage en houdt de auto uit de middagzon. Dat is de handigste optie als u de marina met het historische centrum wilt combineren.' },
        { heading: 'Kiss-and-ride, bereikbaarheid en een praktische tip', body: 'Een korte kiss-and-ridezone ligt bij de marina-ingang voor taxi’s en het op- en afstappen van passagiers. Navigeer naar Praça Dom Francisco Gomes, 8000-168 Faro; de marina is vanaf de A22 / IC4 goed aangegeven. In het hoogseizoen (zomer, festivalweekenden) zijn de plekken vroeg bezet — voor de ochtend aankomen of openbaar vervoer gebruiken voorkomt zoeken. Tarieven en tijdslimieten kunnen veranderen, controleer dus de borden ter plaatse.' },
      ],
      zh: [
        { heading: '蓝区（限时路边停车）', body: '码头沿线的街道与广场采用法鲁的蓝区（Zona Azul）停车制度——路边的停车格需要先购票并放在车内显眼处（可用停车咪表、App 或纸质票）。蓝区限时停放，因此更适合短暂停留、喝杯咖啡或登船出游，而非停一整天。' },
        { heading: '露天公共停车场', body: '码头外围、铁路线旁有一些较大的露天公共停车场。它们更适合长时间停放，往往最后才停满，但夏天遮阴很少。走一段短短的平地就能回到水边。' },
        { heading: '老城附近的地下车库', body: '老城入口处有一个有顶棚、较凉爽的地下车库。按小时计费，携带行李更方便，也能让车辆避开正午烈日。如果你想把码头与历史中心串在一起游玩，这是最便利的选择。' },
        { heading: '落客区、到达方式及实用提示', body: '码头入口处设有短暂停留的落客区，供出租车和乘客上下车使用。导航至 Praça Dom Francisco Gomes, 8000-168 Faro；从 A22 / IC4 上前往码头都有清晰路牌。旺季（夏季、节庆周末）车位很早就会被占满——上午早些到达或乘坐公共交通可免去找车位的麻烦。收费与限时可能调整，请以现场标识为准。' },
      ],
    },
    faq: {
      en: [
        { q: 'Is there parking right at Faro Marina?', a: 'Yes — the marina has a Blue Zone (time-limited) along its streets and a drop-off bay at the entrance. For longer stays, use the open-air public car parks or the covered underground car park near the Old Town.' },
        { q: 'Is the Blue Zone free?', a: 'No. The Blue Zone is paid, time-limited on-street parking; you buy and display a ticket. It is meant for short stops, not all-day parking.' },
        { q: 'Can I park for a full day?', a: 'The open-air public car parks and the underground car park near the Old Town are better for a full day. The Blue Zone is time-limited and not ideal for long stays.' },
        { q: 'How far is parking from the waterfront?', a: 'All of these options are a short, flat walk (a few minutes) from the marina promenade, so even the outer car parks are convenient on foot.' },
      ],
      pt: [
        { q: 'Há estacionamento mesmo na Marina de Faro?', a: 'Sim — a marina tem Zona Azul (duração limitada) ao longo das ruas e uma zona de largada à entrada. Para estadias longas, use os parques públicos ao ar livre ou o parque subterrâneo coberto perto da Cidade Velha.' },
        { q: 'A Zona Azul é gratuita?', a: 'Não. A Zona Azul é estacionamento pago e de duração limitada na via pública; compra-se e expõe-se um bilhete. Destina-se a paragens curtas, não a um dia inteiro.' },
        { q: 'Posso estacionar um dia inteiro?', a: 'Os parques públicos ao ar livre e o parque subterrâneo perto da Cidade Velha são melhores para um dia inteiro. A Zona Azul tem duração limitada e não é ideal para estadias longas.' },
        { q: 'A que distância fica o estacionamento da frente de rio?', a: 'Todas estas opções ficam a uma curta caminhada plana (poucos minutos) da marginal da marina, pelo que mesmo os parques exteriores são convenientes a pé.' },
      ],
      de: [
        { q: 'Gibt es direkt an der Marina de Faro Parkplätze?', a: 'Ja — die Marina verfügt entlang ihrer Straßen über eine Blaue Zone (zeitlich begrenzt) und eine Absetzzone am Eingang. Für längere Aufenthalte nutzen Sie die öffentlichen Parkplätze im Freien oder die überdachte Tiefgarage nahe der Altstadt.' },
        { q: 'Ist die Blaue Zone kostenlos?', a: 'Nein. Die Blaue Zone ist gebührenpflichtiges, zeitlich begrenztes Straßenparken; Sie kaufen und legen ein Ticket aus. Sie ist für kurze Stopps gedacht, nicht für den ganzen Tag.' },
        { q: 'Kann ich dort einen ganzen Tag parken?', a: 'Die öffentlichen Parkplätze im Freien und die Tiefgarage nahe der Altstadt eignen sich besser für einen ganzen Tag. Die Blaue Zone ist zeitlich begrenzt und für längere Aufenthalte weniger geeignet.' },
        { q: 'Wie weit ist das Parken vom Wasser entfernt?', a: 'Alle diese Optionen liegen nur wenige Minuten ebenerdigen Fußwegs von der Marinalpromenade entfernt, sodass selbst die äußeren Parkplätze zu Fuß bequem erreichbar sind.' },
      ],
      es: [
        { q: '¿Hay aparcamiento justo en la Marina de Faro?', a: 'Sí — la marina tiene Zona Azul (de duración limitada) a lo largo de sus calles y una zona de dejada y recogida a la entrada. Para estancias largas, use los aparcamientos públicos al aire libre o el parking subterráneo cubierto cerca del casco antiguo.' },
        { q: '¿Es gratuita la Zona Azul?', a: 'No. La Zona Azul es estacionamiento de pago y duración limitada en la vía pública; se compra y expone un ticket. Está pensada para paradas cortas, no para todo el día.' },
        { q: '¿Puedo aparcar todo el día?', a: 'Los aparcamientos públicos al aire libre y el parking subterráneo cerca del casco antiguo son mejores para todo el día. La Zona Azul tiene duración limitada y no es ideal para estancias largas.' },
        { q: '¿A qué distancia está el aparcamiento del frente marítimo?', a: 'Todas estas opciones quedan a unos minutos a pie, por terreno llano, de la explanada de la marina, por lo que incluso los aparcamientos exteriores son cómodos caminando.' },
      ],
      fr: [
        { q: 'Y a-t-il un parking directement à la Marina de Faro ?', a: 'Oui — la marina dispose d’une zone bleue (à durée limitée) le long de ses rues et d’une zone de dépose-minute à l’entrée. Pour les longs séjours, utilisez les parkings publics en plein air ou le parking souterrain couvert près de la vieille ville.' },
        { q: 'La zone bleue est-elle gratuite ?', a: 'Non. La zone bleue est un stationnement payant et à durée limitée en bord de voirie ; vous achetez et exposez un ticket. Elle est destinée aux arrêts courts, pas à la journée entière.' },
        { q: 'Puis-je me garer toute la journée ?', a: 'Les parkings publics en plein air et le parking souterrain près de la vieille ville conviennent mieux à la journée entière. La zone bleue est à durée limitée et peu adaptée aux longs séjours.' },
        { q: 'À quelle distance le parking se trouve-t-il du front de mer ?', a: 'Toutes ces options sont à quelques minutes de marche, sur terrain plat, de la promenade de la marina, donc même les parkings extérieurs sont faciles d’accès à pied.' },
      ],
      nl: [
        { q: 'Is er parkeren direct bij de Marina de Faro?', a: 'Ja — de marina heeft langs zijn straten een blauwe zone (tijdelijk) en een kiss-and-ridezone bij de ingang. Voor langere verblijven gebruikt u de openbare parkeerterreinen in de open lucht of de overdekte ondergrondse garage bij de oude stad.' },
        { q: 'Is de blauwe zone gratis?', a: 'Nee. De blauwe zone is betaald, tijdelijk parkeren aan de straat; u koopt en legt een ticket neer. Hij is bedoeld voor korte stops, niet voor de hele dag.' },
        { q: 'Kan ik er de hele dag parkeren?', a: 'De openbare parkeerterreinen in de open lucht en de ondergrondse garage bij de oude stad zijn beter voor een hele dag. De blauwe zone is tijdelijk en minder geschikt voor lange verblijven.' },
        { q: 'Hoe ver ligt het parkeren van het water?', a: 'Al deze opties liggen op een korte, vlakke wandeling (enkele minuten) van de marinapromenade, dus zelfs de buitenste terreinen zijn te voet handig.' },
      ],
      zh: [
        { q: '法鲁码头有停车场吗？', a: '有——码头沿街设有蓝区（限时）停车，入口处也有短暂停留的落客区。若要停留更久，请使用露天公共停车场或老城附近有顶棚的地下车库。' },
        { q: '蓝区免费吗？', a: '不免费。蓝区是按时间限定的路边收费停车，需购票并放在车内显眼处。它适合短暂停留，不适合停一整天。' },
        { q: '可以停一整天吗？', a: '露天公共停车场和老城附近的地下车库更适合停一整天。蓝区限时停放，不适合长时间停留。' },
        { q: '停车场离水边多远？', a: '所有这些选项都离码头步道只有几分钟的平地步行路程，即便最外面的停车场走路也很方便。' },
      ],
    },
  },
  {
    slug: { en: 'boat-trips', pt: 'passeios-de-barco', de: 'bootstouren', es: 'paseos-en-barco', fr: 'excursions-en-bateau', nl: 'boottochten', zh: 'boat-trips' },
    title: {
      en: 'Ria Formosa Boat Trips from Faro Marina',
      pt: 'Passeios de Barco pela Ria Formosa a partir da Marina de Faro',
      de: 'Bootstouren durch die Ria Formosa ab der Marina de Faro',
      es: 'Paseos en barco por la Ria Formosa desde la Marina de Faro',
      fr: 'Excursions en bateau dans la Ria Formosa depuis la Marina de Faro',
      nl: 'Boottochten door de Ria Formosa vanaf de Marina de Faro',
      zh: '从法鲁码头出发的 Ria Formosa 乘船游',
    },
    intro: {
      en: 'Faro Marina is the main embarkation point for boat trips into the Ria Formosa Natural Park — island beaches (Ilha Deserta, Barreta, Culatra), birdwatching and the lagoon’s wildlife. Here is what to know before you book.',
      pt: 'A Marina de Faro é o principal ponto de embarque para passeios de barco pela Ria Formosa — praias-barreira (Ilha Deserta, Barreta, Culatra), observação de aves e vida selvagem da laguna. Isto é o que deve saber antes de reservar.',
      de: 'Die Marina de Faro ist der Hauptanlegesteg für Bootsfahrten in den Naturpark Ria Formosa — Inselstrände (Ilha Deserta, Barreta, Culatra), Vogelbeobachtung und die Tierwelt der Lagune. Hier ist, was Sie vor der Buchung wissen sollten.',
      es: 'La Marina de Faro es el principal punto de embarque para paseos en barco por la Ria Formosa — playas-barrera (Ilha Deserta, Barreta, Culatra), observación de aves y fauna de la laguna. Esto es lo que debe saber antes de reservar.',
      fr: 'La Marina de Faro est le principal point d’embarquement pour les excursions en bateau dans le parc naturel de la Ria Formosa — plages-barrière (Ilha Deserta, Barreta, Culatra), observation des oiseaux et faune de la lagune. Voici ce qu’il faut savoir avant de réserver.',
      nl: 'De Marina de Faro is het belangrijkste inschepingspunt voor boottochten door de Ria Formosa — eilandstranden (Ilha Deserta, Barreta, Culatra), vogels kijken en het wilde leven van de lagune. Dit is wat u moet weten voordat u boekt.',
      zh: '法鲁码头是进入 Ria Formosa 自然公园乘船游的主要登船点——屏障岛海滩（Ilha Deserta、Barreta、Culatra）、观鸟与潟湖野生动物。预订前先了解这些信息。',
    },
    sections: {
      en: [
        { heading: 'Where trips depart', body: 'Tour boats and water-taxis leave from the marina quay, a few steps from Praça Dom Francisco Gomes. Operators run scheduled departures in season and on-demand in quieter months; kiosks and boarding points are signed along the waterfront.' },
        { heading: 'What you can visit', body: 'The classic trips cross the lagoon to the barrier-island beaches — Ilha Deserta (Barreta), Culatra and the sandbanks between them. Many combine a beach drop-off with a guided wildlife or birdwatching loop through the channels of the Ria Formosa.' },
        { heading: 'Timing, duration and season', body: 'Short crossings take roughly 30–60 minutes each way; combined tours with beach time run 2–4 hours. Spring and autumn are calm and uncrowded; summer is the peak, with more frequent departures but busier boats. Some winter services are reduced.' },
        { heading: 'A practical note on booking and prices', body: 'This guide does not sell or endorse any operator. Compare a few desks at the marina, confirm the route, total time and return schedule, and ask about life jackets and accessibility before you board. Prices and timetables change with the season, so verify on the day.' },
      ],
      pt: [
        { heading: 'Onde os passeios partem', body: 'Os barcos de turismo e as water-taxis partem da zona de cais da marina, a poucos passos da Praça Dom Francisco Gomes. Os operadores fazem saídas programadas na época alta e a pedido nos meses mais calmos; os quiosques e os pontos de embarque estão sinalizados ao longo da frente de rio.' },
        { heading: 'O que pode visitar', body: 'Os passeios clássicos atravessam a laguna até às praias-barreira — Ilha Deserta (Barreta), Culatra e os bancos de areia entre elas. Muitos combinam uma paragem na praia com um circuito guiado de vida selvagem ou observação de aves pelos canais da Ria Formosa.' },
        { heading: 'Horários, duração e época', body: 'As travessias curtas demoram cerca de 30–60 minutos em cada sentido; os tours combinados com tempo de praia demoram 2–4 horas. A primavera e o outono estão calmos e com menos gente; o verão é o pico, com mais saídas mas barcos mais cheios. Alguns serviços de inverno são reduzidos.' },
        { heading: 'Uma nota prática sobre reserva e preços', body: 'Este guia não vende nem recomenda qualquer operador. Compare alguns balcões na marina, confirme o percurso, o tempo total e o horário de regresso e pergunte sobre coletes e acessibilidade antes de embarcar. Os preços e os horários mudam com a época, por isso verifique no dia.' },
      ],
      de: [
        { heading: 'Wo die Fahrten starten', body: 'Ausflugsboote und Wassertaxis legen am Marinalsteg an, nur wenige Schritte von der Praça Dom Francisco Gomes entfernt. Die Anbieter bieten in der Saison feste Abfahrten und in ruhigeren Monaten auf Abruf an; Kioske und Einschiffungsstellen sind entlang des Wasserfront ausgeschildert.' },
        { heading: 'Was Sie besuchen können', body: 'Die klassischen Fahrten überqueren die Lagune zu den Barriere-Inselstränden — Ilha Deserta (Barreta), Culatra und die Sandbänke dazwischen. Viele verbinden einen Strandaufenthalt mit einer geführten Wildtier- oder Vogelbeobachtungstour durch die Kanäle der Ria Formosa.' },
        { heading: 'Zeitpunkt, Dauer und Saison', body: 'Kurze Überquerungen dauern etwa 30–60 Minuten pro Strecke; kombinierte Touren mit Strandzeit dauern 2–4 Stunden. Frühling und Herbst sind ruhig und weniger überlaufen; der Sommer ist der Höhepunkt mit häufigeren Abfahrten, aber volleren Booten. Einige Winterverbindungen sind reduziert.' },
        { heading: 'Ein praktischer Hinweis zu Buchung und Preisen', body: 'Dieser Reiseführer verkauft oder empfiehlt keinen Anbieter. Vergleichen Sie einige Schalter an der Marina, klären Sie Route, Gesamtdauer und Rückfahrtzeit und fragen Sie vor dem Einschiffen nach Schwimmwesten und Barrierefreiheit. Preise und Fahrpläne ändern sich mit der Saison, prüfen Sie also am Tag selbst.' },
      ],
      es: [
        { heading: 'Dónde salen los paseos', body: 'Los barcos de turismo y las water-taxis salen del muelle de la marina, a pocos pasos de la Praça Dom Francisco Gomes. Los operadores tienen salidas programadas en temporada alta y a petición en los meses más tranquilos; los quioscos y los puntos de embarque están señalizados a lo largo del frente marítimo.' },
        { heading: 'Qué puede visitar', body: 'Los paseos clásicos cruzan la laguna hasta las playas-barrera — Ilha Deserta (Barreta), Culatra y los bancos de arena entre ellas. Muchos combinan una parada en la playa con un circuito guiado de fauna o observación de aves por los canales de la Ria Formosa.' },
        { heading: 'Horarios, duración y temporada', body: 'Los cruces cortos duran unos 30–60 minutos en cada sentido; las visitas combinadas con tiempo de playa duran 2–4 horas. La primavera y el otoño están tranquilos y con menos gente; el verano es el punto álgido, con más salidas pero barcos más llenos. Algunos servicios de invierno se reducen.' },
        { heading: 'Una nota prática sobre reserva y precios', body: 'Esta guía no vende ni recomienda ningún operador. Compare varios mostradores en la marina, confirme la ruta, el tiempo total y el horario de regreso y pregunte por los chalecos y la accesibilidad antes de embarcar. Los precios y los horarios cambian con la temporada, así que verifíquelos el mismo día.' },
      ],
      fr: [
        { heading: 'Où les excursions démarrent', body: 'Les bateaux de tourisme et les water-taxis partent du quai de la marina, à quelques pas de la Praça Dom Francisco Gomes. Les opérateurs proposent des départs programmés en haute saison et à la demande les mois plus calmes ; les kiosques et les points d’embarquement sont signalés le long du front de mer.' },
        { heading: 'Que pouvez-vous visiter', body: 'Les excursions classiques traversent la lagune jusqu’aux plages-barrière — Ilha Deserta (Barreta), Culatra et les bancs de sable entre elles. Beaucoup combinent une halte à la plage avec une boucle guidée d’observation de la faune ou des oiseaux dans les chenaux de la Ria Formosa.' },
        { heading: 'Horaires, durée et saison', body: 'Les traversées courtes durent environ 30–60 minutes dans chaque sens ; les visites combinées avec du temps à la plage durent 2–4 heures. Le printemps et l’automne sont calmes et moins fréquentés ; l’été est le point culminant, avec des départs plus fréquents mais des bateaux plus pleins. Certains services hivernaux sont réduits.' },
        { heading: 'Une note pratique sur la réservation et les prix', body: 'Ce guide ne vend ni ne recommande aucun opérateur. Comparez quelques comptoirs à la marina, confirmez l’itinéraire, le temps total et l’horaire de retour, et renseignez-vous sur les gilets de sauvetage et l’accessibilité avant d’embarquer. Les prix et les horaires changent selon la saison, vérifiez donc le jour même.' },
      ],
      nl: [
        { heading: 'Waar de tochten vertrekken', body: 'Toerboten en watertaxi’s vertrekken van de marinasteiger, op enkele passen van de Praça Dom Francisco Gomes. Aanbieders hebben in het seizoen vaste vertrekken en in rustigere maanden op afroep; kiosken en instapplaatsen zijn langs de waterkant aangegeven.' },
        { heading: 'Wat u kunt bezoeken', body: 'De klassieke tochten steken de lagune over naar de eilandstranden — Ilha Deserta (Barreta), Culatra en de zandbanken daartussen. Veel combineren een strandstop met een begeleide wildlife- of vogelskijktocht door de kanalen van de Ria Formosa.' },
        { heading: 'Tijdstip, duur en seizoen', body: 'Korte overtochten duren ongeveer 30–60 minuten per enkele richting; gecombineerde tours met strandtijd duren 2–4 uur. Voorjaar en najaar zijn rustig en minder druk; de zomer is het hoogseizoen, met frequentere vertrekken maar vollere boten. Sommige winterdiensten zijn beperkt.' },
        { heading: 'Een praktische tip over boeking en prijzen', body: 'Deze gids verkoopt of beveelt geen enkele aanbieder aan. Vergelijk een paar balies bij de marina, bevestig de route, de totale tijd en het terugreisschema en vraag voor het inschepen naar reddingsvesten en toegankelijkheid. Prijzen en dienstregelingen veranderen per seizoen, controleer dit dus ter plaatse.' },
      ],
      zh: [
        { heading: '游船从哪里出发', body: '观光船与水上出租车从码头栈桥出发，距离 Praça Dom Francisco Gomes 仅几步之遥。运营商在旺季有固定班次，在较淡的月份按需发船；水岸沿线的售票亭与上船点都有清晰标识。' },
        { heading: '可以游览什么', body: '经典路线横跨潟湖前往屏障岛海滩——Ilha Deserta（Barreta）、Culatra 以及它们之间的沙洲。很多行程会把海滩停留，与穿越 Ria Formosa 水道的野生动物或观鸟导览结合在一起。' },
        { heading: '时间、时长与季节', body: '短途横渡单程约需 30–60 分钟；包含海滩时间的组合游通常耗时 2–4 小时。春秋两季平静且人少；夏季是高峰，班次更频繁但船也更满。部分冬季服务会减少。' },
        { heading: '关于预订与价格的实用提示', body: '本指南不出售也不推荐任何运营商。请在码头比较几家售票亭，确认路线、总时长与返程时间，登船前询问救生衣与无障碍设施。价格与时刻表随季节变化，请以当天实际情况为准。' },
      ],
    },
    faq: {
      en: [
        { q: 'Do boat trips leave from Faro Marina?', a: 'Yes. Faro Marina (Doca de Faro) is the main embarkation point for Ria Formosa tours and water-taxis to the barrier-island beaches.' },
        { q: 'How long is a boat trip?', a: 'Short crossings are about 30–60 minutes each way; tours that include beach time and a wildlife loop typically run 2–4 hours.' },
        { q: 'Which islands can I visit?', a: 'The most common destinations are Ilha Deserta (Barreta) and Culatra, reached across the Ria Formosa lagoon.' },
        { q: 'Do I need to book in advance?', a: 'In summer, booking or arriving early is wise as boats fill up. In quieter months you can often board on demand at the marina kiosks.' },
      ],
      pt: [
        { q: 'Os passeios de barco partem da Marina de Faro?', a: 'Sim. A Marina de Faro (Doca de Faro) é o principal ponto de embarque para os tours da Ria Formosa e as water-taxis para as praias-barreira.' },
        { q: 'Quanto tempo demora um passeio de barco?', a: 'As travessias curtas demoram cerca de 30–60 minutos em cada sentido; os tours com tempo de praia e um circuito de vida selvagem demoram tipicamente 2–4 horas.' },
        { q: 'Que ilhas posso visitar?', a: 'Os destinos mais comuns são a Ilha Deserta (Barreta) e a Culatra, alcançadas através da laguna da Ria Formosa.' },
        { q: 'Preciso de reservar com antecedência?', a: 'No verão, reservar ou chegar cedo é aconselhável, pois os barcos enchem. Nos meses mais calmos, pode muitas vezes embarcar a pedido nos quiosques da marina.' },
      ],
      de: [
        { q: 'Starten Bootstouren an der Marina de Faro?', a: 'Ja. Die Marina de Faro (Doca de Faro) ist der Hauptanlegesteg für Ria-Formosa-Touren und Wassertaxis zu den Barriere-Inselstränden.' },
        { q: 'Wie lange dauert eine Bootstour?', a: 'Kurze Überquerungen dauern etwa 30–60 Minuten pro Strecke; Touren mit Strandzeit und einer Wildtierschleife dauern typischerweise 2–4 Stunden.' },
        { q: 'Welche Inseln kann ich besuchen?', a: 'Die häufigsten Ziele sind die Ilha Deserta (Barreta) und Culatra, die über die Lagune der Ria Formosa erreicht werden.' },
        { q: 'Muss ich im Voraus buchen?', a: 'Im Sommer ist Reservieren oder frühes Eintreffen klug, da die Boote voll werden. In ruhigeren Monaten können Sie oft vor Ort an den Kiosken der Marina einschiffen.' },
      ],
      es: [
        { q: '¿Salen paseos en barco de la Marina de Faro?', a: 'Sí. La Marina de Faro (Doca de Faro) es el principal punto de embarque para los tours de la Ria Formosa y las water-taxis hacia las playas-barrera.' },
        { q: '¿Cuánto dura un paseo en barco?', a: 'Las travesías cortas duran unos 30–60 minutos en cada sentido; las visitas con tiempo de playa y un circuito de fauna suelen durar 2–4 horas.' },
        { q: '¿Qué islas puedo visitar?', a: 'Los destinos más comunes son la Ilha Deserta (Barreta) y Culatra, alcanzadas a través de la laguna de la Ria Formosa.' },
        { q: '¿Necesito reservar con antelación?', a: 'En verano, reservar o llegar temprano es aconsejable, pues los barcos se llenan. En los meses más tranquilos, a menudo puede embarcar a petición en los quioscos de la marina.' },
      ],
      fr: [
        { q: 'Les excursions en bateau partent-elles de la Marina de Faro ?', a: 'Oui. La Marina de Faro (Doca de Faro) est le principal point d’embarquement pour les visites de la Ria Formosa et les water-taxis vers les plages-barrière.' },
        { q: 'Combien de temps dure une excursion en bateau ?', a: 'Les traversées courtes durent environ 30–60 minutes dans chaque sens ; les visites avec du temps à la plage et une boucle faune durent généralement 2–4 heures.' },
        { q: 'Quelles îles puis-je visiter ?', a: 'Les destinations les plus courantes sont l’Ilha Deserta (Barreta) et Culatra, accessibles via la lagune de la Ria Formosa.' },
        { q: 'Dois-je réserver à l’avance ?', a: 'En été, réserver ou arriver tôt est conseillé car les bateaux se remplissent. Les mois plus calmes, vous pouvez souvent embarquer à la demande aux kiosques de la marina.' },
      ],
      nl: [
        { q: 'Vertrekken boottochten van de Marina de Faro?', a: 'Ja. De Marina de Faro (Doca de Faro) is het belangrijkste inschepingspunt voor Ria Formosa-tours en watertaxi’s naar de eilandstranden.' },
        { q: 'Hoe lang duurt een boottocht?', a: 'Korte overtochten duren ongeveer 30–60 minuten per enkele richting; tours met strandtijd en een wildlifetour duren doorgaans 2–4 uur.' },
        { q: 'Welke eilanden kan ik bezoeken?', a: 'De meest voorkomende bestemmingen zijn Ilha Deserta (Barreta) en Culatra, bereikbaar via de lagune van de Ria Formosa.' },
        { q: 'Moet ik van tevoren boeken?', a: 'In de zomer is reserveren of vroeg komen verstandig, omdat boten vol raken. In rustigere maanden kunt u vaak ter plaatse inschepen bij de kiosken van de marina.' },
      ],
      zh: [
        { q: '乘船游从法鲁码头出发吗？', a: '是的。法鲁码头（Doca de Faro）是前往 Ria Formosa 各屏障岛海滩的游船与水上出租车主要登船点。' },
        { q: '乘船游要多久？', a: '短途横渡单程约 30–60 分钟；包含海滩时间和观野生动物的组合行程通常耗时 2–4 小时。' },
        { q: '可以游览哪些岛屿？', a: '最常见的目的地是 Ilha Deserta（Barreta）和 Culatra，需穿越 Ria Formosa 潟湖抵达。' },
        { q: '需要提前预订吗？', a: '夏季建议预订或早到，因为船会很满。在较淡的月份，通常可以当场在码头售票亭按需登船。' },
      ],
    },
  },
  {
    slug: { en: 'old-town-walk', pt: 'centro-historico-a-pe', de: 'altstadt-spaziergang', es: 'paseo-casco-antiguo', fr: 'promenade-vieille-ville', nl: 'oude-stad-wandeling', zh: 'old-town-walk' },
    title: {
      en: 'Walking from Faro Marina to the Old Town',
      pt: 'Caminhada da Marina de Faro até à Cidade Velha',
      de: 'Vom Marinas promenade zur Altstadt von Faro',
      es: 'Paseo a pie de la Marina de Faro al casco antiguo',
      fr: 'Promenade de la Marina de Faro à la vieille ville',
      nl: 'Lopend van de Marina de Faro naar de oude stad',
      zh: '从法鲁码头步行到老城',
    },
    intro: {
      en: 'A flat, step-free walking route from Faro Marina (Doca de Faro) into the historic centre — Praça Dom Francisco Gomes, Arco da Vila, Faro Cathedral and the Old Town streets.',
      pt: 'Um percurso plano e sem degraus da Marina de Faro (Doca de Faro) até ao centro histórico — Praça Dom Francisco Gomes, Arco da Vila, Sé de Faro e as ruas da Cidade Velha.',
      de: 'Eine ebene, stufenfreie Wanderroute von der Marina de Faro (Doca de Faro) ins historische Zentrum — Praça Dom Francisco Gomes, Arco da Vila, die Kathedrale von Faro und die Gassen der Altstadt.',
      es: 'Un recorrido llano y sin escalones desde la Marina de Faro (Doca de Faro) hasta el centro histórico — Praça Dom Francisco Gomes, Arco da Vila, la Catedral de Faro y las calles del casco antiguo.',
      fr: 'Un itinéraire plat et sans marches de la Marina de Faro (Doca de Faro) jusqu’au centre historique — Praça Dom Francisco Gomes, Arco da Vila, la cathédrale de Faro et les rues de la vieille ville.',
      nl: 'Een vlakke, traploze wandelroute van de Marina de Faro (Doca de Faro) naar het historische centrum — Praça Dom Francisco Gomes, Arco da Vila, de kathedraal van Faro en de straten van de oude stad.',
      zh: '一条从法鲁码头（Doca de Faro）前往历史中心的平地、无障碍步行路线——Praça Dom Francisco Gomes、Arco da Vila、法鲁大教堂与老城街巷。',
    },
    sections: {
      en: [
        { heading: 'The route', body: 'Start at the marina waterfront and cross Praça Dom Francisco Gomes. Continue to the Arco da Vila, the neoclassical gate into the walled Old Town, then on to Faro Cathedral (Sé). The whole loop is roughly 500 m of flat pavement — about a 10-minute stroll.' },
        { heading: 'Praça Dom Francisco Gomes', body: 'The square in front of the marina is the natural meeting point: shaded benches, the Arco da Vila to one side, and views across the water. It is where most visitors pause before heading into the centre.' },
        { heading: 'Arco da Vila', body: 'Designed by Italian architect Francisco Xavier Fabri in 1812 at the invitation of Bishop D. Francisco Gomes, this neoclassical arch is Faro’s most representative landmark and the formal entrance to the Old Town.' },
        { heading: 'Faro Cathedral and the Old Town', body: 'A short walk past the arch brings you to the Sé and the tangle of whitewashed alleys, cafés and small shops inside the walls. Cobblestones begin here, so wheeled luggage is easiest handled before you enter.' },
      ],
      pt: [
        { heading: 'O percurso', body: 'Comece na frente de rio da marina e atravesse a Praça Dom Francisco Gomes. Continue até ao Arco da Vila, a porta neoclássica para a Cidade Velha murada, e depois até à Sé de Faro. Todo o circuito tem cerca de 500 m de passeio plano — uns 10 minutos a pé.' },
        { heading: 'Praça Dom Francisco Gomes', body: 'A praça em frente à marina é o ponto de encontro natural: bancos sombreados, o Arco da Vila de um lado e vistas sobre a água. É onde a maioria dos visitantes faz uma pausa antes de entrar no centro.' },
        { heading: 'Arco da Vila', body: 'Projetado pelo arquiteto italiano Francisco Xavier Fabri em 1812, a convite do bispo D. Francisco Gomes, este arco neoclássico é o marco mais representativo de Faro e a entrada formal para a Cidade Velha.' },
        { heading: 'Sé de Faro e a Cidade Velha', body: 'Uma curta caminhada após o arco leva à Sé e ao emaranhado de becos caiados, cafés e pequenas lojas dentro das muralhas. A calçada começa aqui, pelo que as malas com rodas são mais fáceis de gerir antes de entrar.' },
      ],
      de: [
        { heading: 'Die Route', body: 'Beginnen Sie an der Marinalpromenade und überqueren Sie die Praça Dom Francisco Gomes. Gehen Sie weiter zum Arco da Vila, dem neoklassischen Tor in die ummauerte Altstadt, und dann weiter zur Kathedrale von Faro (Sé). Die gesamte Schleife ist etwa 500 m ebener Gehweg — etwa ein 10-minütiger Spaziergang.' },
        { heading: 'Praça Dom Francisco Gomes', body: 'Der Platz vor der Marina ist der natürliche Treffpunkt: schattige Bänke, der Arco da Vila an einer Seite und Blick über das Wasser. Hier machen die meisten Besucher eine Pause, bevor sie ins Zentrum gehen.' },
        { heading: 'Arco da Vila', body: 'Entworfen vom italienischen Architekten Francisco Xavier Fabri im Jahr 1812 auf Einladung des Bischofs D. Francisco Gomes, ist dieser neoklassische Bogen das repräsentativste Wahrzeichen von Faro und der formelle Eingang zur Altstadt.' },
        { heading: 'Kathedrale von Faro und die Altstadt', body: 'Ein kurzer Spaziergang hinter dem Bogen führt zur Sé und zum Gewirr von weißgetünchten Gassen, Cafés und kleinen Läden innerhalb der Mauern. Hier beginnt das Kopfsteinpflaster, daher ist Rollgepäck am besten vor dem Betreten zu handhaben.' },
      ],
      es: [
        { heading: 'El recorrido', body: 'Comience en el paseo marítimo de la marina y cruce la Praça Dom Francisco Gomes. Continúe hasta el Arco da Vila, la puerta neoclásica a la ciudad vieja amurallada, y luego hasta la Catedral de Faro (Sé). Todo el circuito son unos 500 m de acera llana — unos 10 minutos a pie.' },
        { heading: 'Praça Dom Francisco Gomes', body: 'La plaza frente a la marina es el punto de encuentro natural: bancos con sombra, el Arco da Vila a un lado y vistas sobre el agua. Es donde la mayoría de los visitantes hacen una pausa antes de entrar en el centro.' },
        { heading: 'Arco da Vila', body: 'Diseñado por el arquitecto italiano Francisco Xavier Fabri en 1812 por invitación del obispo D. Francisco Gomes, este arco neoclásico es el hito más representativo de Faro y la entrada formal a la ciudad vieja.' },
        { heading: 'Catedral de Faro y la ciudad vieja', body: 'Un corto paseo tras el arco lleva a la Sé y al laberinto de callejuelas encaladas, cafés y pequeñas tiendas dentro de las murallas. Aquí empieza el empedrado, por lo que el equipaje con ruedas se maneja mejor antes de entrar.' },
      ],
      fr: [
        { heading: 'L’itinéraire', body: 'Démarrez sur la promenade de la marina et traversez la Praça Dom Francisco Gomes. Continuez jusqu’à l’Arco da Vila, la porte néoclassique de la vieille ville fortifiée, puis jusqu’à la cathédrale de Faro (Sé). La boucle entière fait environ 500 m de trottoir plat — environ 10 minutes de marche.' },
        { heading: 'Praça Dom Francisco Gomes', body: 'La place devant la marina est le point de rencontre naturel : bancs à l’ombre, l’Arco da Vila d’un côté et la vue sur l’eau. C’est ici que la plupart des visiteurs font une pause avant de rejoindre le centre.' },
        { heading: 'Arco da Vila', body: 'Conçu par l’architecte italien Francisco Xavier Fabri en 1812 à l’invitation de l’évêque D. Francisco Gomes, cet arc néoclassique est le monument le plus représentatif de Faro et l’entrée officielle de la vieille ville.' },
        { heading: 'Cathédrale de Faro et la vieille ville', body: 'Une courte promenade après l’arc mène à la Sé et au dédale de ruelles blanchies à la chaux, de cafés et de petites boutiques dans les murs. Le pavé commence ici, donc les bagages à roulettes se gèrent mieux avant d’entrer.' },
      ],
      nl: [
        { heading: 'De route', body: 'Begin bij de marinapromenade en steek de Praça Dom Francisco Gomes over. Loop door naar de Arco da Vila, de neoclassicistische poort naar de ommuurde oude stad, en vervolgens naar de kathedraal van Faro (Sé). De hele lus is ongeveer 500 m vlakke stoep — zo’n 10 minuten lopen.' },
        { heading: 'Praça Dom Francisco Gomes', body: 'Het plein voor de marina is het natuurlijke ontmoetingspunt: schaduwrijke banken, de Arco da Vila aan één kant en uitzicht over het water. Hier pauzeren de meeste bezoekers even voordat ze het centrum ingaan.' },
        { heading: 'Arco da Vila', body: 'Ontworpen door de Italiaanse architect Francisco Xavier Fabri in 1812 op uitnodiging van bisschop D. Francisco Gomes, is deze neoclassicistische boog het meest representatieve symbool van Faro en de officiële ingang van de oude stad.' },
        { heading: 'Kathedraal van Faro en de oude stad', body: 'Een korte wandeling na de boog brengt u naar de Sé en het doolhof van witgekalkte steegjes, cafés en kleine winkels binnen de muren. Hier begint de kei, dus rolkoffers zijn het makkelijkst te hanteren voordat u naar binnen gaat.' },
      ],
      zh: [
        { heading: '路线', body: '从码头滨水步道出发，穿过 Praça Dom Francisco Gomes。继续走到 Arco da Vila——通往城墙老城的新古典主义城门，再前往法鲁大教堂（Sé）。整条环线约 500 米平整人行道——步行约 10 分钟。' },
        { heading: 'Praça Dom Francisco Gomes', body: '码头前的广场是天然的会合点：有遮阴的长椅、一侧的 Arco da Vila，以及越过水面的景致。多数游客在进入市中心前都会在这里稍作停留。' },
        { heading: 'Arco da Vila', body: '由意大利建筑师 Francisco Xavier Fabri 于 1812 年应主教 D. Francisco Gomes 之邀设计，这座新古典主义拱门是法鲁最具代表性的地标，也是老城的正式入口。' },
        { heading: '法鲁大教堂与老城', body: '穿过拱门走一小段便抵达 Sé，以及城墙内白墙小巷、咖啡馆与小店的迷宫。鹅卵石路从这里开始，因此带轮行李最好在进入前处理好。' },
      ],
    },
    faq: {
      en: [
        { q: 'How far is the Old Town from Faro Marina?', a: 'It is about 500 m of flat pavement — a 6–10 minute walk from the marina to the Arco da Vila and the historic centre.' },
        { q: 'Is the walk step-free and accessible?', a: 'Yes. The route from the marina to the Arco da Vila is flat and step-free. Cobblestones begin only inside the Old Town walls.' },
        { q: 'What is the starting point of the walk?', a: 'Start at the marina waterfront / Praça Dom Francisco Gomes, then follow the signs through the Arco da Vila into the Old Town.' },
        { q: 'Can I do this walk with luggage?', a: 'Yes, up to the Arco da Vila. The Old Town alleys are cobbled, so wheeled luggage is easiest handled before you enter the walls.' },
      ],
      pt: [
        { q: 'A que distância fica a Cidade Velha da Marina de Faro?', a: 'Fica a cerca de 500 m de passeio plano — 6–10 minutos a pé da marina até ao Arco da Vila e ao centro histórico.' },
        { q: 'O percurso é sem degraus e acessível?', a: 'Sim. O percurso da marina até ao Arco da Vila é plano e sem degraus. A calçada começa só dentro das muralhas da Cidade Velha.' },
        { q: 'Qual é o ponto de partida da caminhada?', a: 'Comece na frente de rio da marina / Praça Dom Francisco Gomes e siga as indicações através do Arco da Vila para a Cidade Velha.' },
        { q: 'Posso fazer esta caminhada com bagagem?', a: 'Sim, até ao Arco da Vila. Os becos da Cidade Velha são de calçada, pelo que as malas com rodas são mais fáceis de gerir antes de entrar nas muralhas.' },
      ],
      de: [
        { q: 'Wie weit ist die Altstadt von der Marina de Faro entfernt?', a: 'Es sind etwa 500 m ebener Gehweg — ein 6–10-minütiger Spaziergang von der Marina bis zum Arco da Vila und dem historischen Zentrum.' },
        { q: 'Ist der Spaziergang stufenfreif und barrierearm?', a: 'Ja. Die Route von der Marina zum Arco da Vila ist eben und stufenfreif. Kopfsteinpflaster beginnt erst innerhalb der Altstadtmauern.' },
        { q: 'Was ist der Startpunkt des Spaziergangs?', a: 'Beginnen Sie an der Marinalpromenade / Praça Dom Francisco Gomes und folgen Sie den Schildern durch den Arco da Vila in die Altstadt.' },
        { q: 'Kann ich diesen Spaziergang mit Gepäck machen?', a: 'Ja, bis zum Arco da Vila. Die Gassen der Altstadt sind gepflastert, daher ist Rollgepäck am besten vor dem Betreten der Mauern zu handhaben.' },
      ],
      es: [
        { q: '¿A qué distancia está el casco antiguo de la Marina de Faro?', a: 'Son unos 500 m de acera llana — 6–10 minutos a pie desde la marina hasta el Arco da Vila y el centro histórico.' },
        { q: '¿Es el paseo sin escalones y accesible?', a: 'Sí. La ruta de la marina al Arco da Vila es llana y sin escalones. El empedrado empieza solo dentro de las murallas de la ciudad vieja.' },
        { q: '¿Cuál es el punto de partida del paseo?', a: 'Comience en el paseo marítimo de la marina / Praça Dom Francisco Gomes y siga las indicaciones a través del Arco da Vila hacia la ciudad vieja.' },
        { q: '¿Puedo hacer este paseo con equipaje?', a: 'Sí, hasta el Arco da Vila. Los callejones de la ciudad vieja son de empedrado, por lo que el equipaje con ruedas se maneja mejor antes de entrar en las murallas.' },
      ],
      fr: [
        { q: 'À quelle distance la vieille ville se trouve-t-elle de la Marina de Faro ?', a: 'C’est environ 500 m de trottoir plat — 6 à 10 minutes à pied de la marina jusqu’à l’Arco da Vila et au centre historique.' },
        { q: 'La promenade est-elle sans marches et accessible ?', a: 'Oui. L’itinéraire de la marina à l’Arco da Vila est plat et sans marches. Le pavé ne commence qu’à l’intérieur des murs de la vieille ville.' },
        { q: 'Quel est le point de départ de la promenade ?', a: 'Démarrez sur la promenade de la marina / Praça Dom Francisco Gomes et suivez les panneaux à travers l’Arco da Vila vers la vieille ville.' },
        { q: 'Puis-je faire cette promenade avec des bagages ?', a: 'Oui, jusqu’à l’Arco da Vila. Les ruelles de la vieille ville sont pavées, donc les bagages à roulettes se gèrent mieux avant d’entrer dans les murs.' },
      ],
      nl: [
        { q: 'Hoe ver ligt de oude stad van de Marina de Faro?', a: 'Het is ongeveer 500 m vlakke stoep — 6–10 minuten lopen van de marina naar de Arco da Vila en het historische centrum.' },
        { q: 'Is de wandeling zonder trappen en toegankelijk?', a: 'Ja. De route van de marina naar de Arco da Vila is vlak en zonder trappen. Keien beginnen pas binnen de muren van de oude stad.' },
        { q: 'Wat is het startpunt van de wandeling?', a: 'Begin bij de marinapromenade / Praça Dom Francisco Gomes en volg de borden door de Arco da Vila naar de oude stad.' },
        { q: 'Kan ik deze wandeling met bagage doen?', a: 'Ja, tot de Arco da Vila. De steegjes van de oude stad zijn geplaveid, dus rolkoffers zijn het makkelijkst te hanteren voordat u de muren ingaat.' },
      ],
      zh: [
        { q: '老城离法鲁码头多远？', a: '约 500 米平整人行道——从码头走到 Arco da Vila 和历史中心约需 6–10 分钟。' },
        { q: '步行路线是无障碍、无台阶的吗？', a: '是的。从码头到 Arco da Vila 的路线平坦、没有台阶。鹅卵石路只在老城墙内才开始。' },
        { q: '步行从哪里出发？', a: '从码头滨水步道 / Praça Dom Francisco Gomes 出发，沿路牌穿过 Arco da Vila 进入老城。' },
        { q: '可以带着行李走这条路线吗？', a: '可以，直到 Arco da Vila。老城小巷是鹅卵石路，因此带轮行李最好在进入城墙前处理好。' },
      ],
    },
  },
];

export const TOPIC_LANGS = ['en', 'pt', 'de', 'es', 'fr', 'nl', 'zh'] as const;

// Resolve a topic by language + slug (used by the dynamic route).
export function findTopic(lang: string, slug: string): TopicContent | undefined {
  return TOPICS.find((t) => t.slug[lang as keyof typeof t.slug] === slug);
}

// The slug for a topic in a given language.
export function topicSlug(t: TopicContent, lang: string): string {
  return t.slug[lang as keyof typeof t.slug] ?? t.slug.en;
}
