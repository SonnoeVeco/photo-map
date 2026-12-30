const places = [
  { name: "York Minster", category: "Church", coords: [53.96195, -1.08197], description: "An Anglican cathedral, constructed between 1220 and 1472.", website: "https://yorkminster.org/", base: "minster", count: 10 },
  { name: "Clifford's Tower", category: "Castle", coords: [53.95561, -1.08017], description: "Remains of the Norman castle in York.", website: "https://www.english-heritage.org.uk/visit/places/cliffords-tower-york/", base: "clifford", count: 4 },
  { name: "Tenby", category: "Town", coords: [51.672573, -4.695816], description: "A picturesque 12th-century seaside town.", website: "https://www.visitwales.com/destinations/west-wales/pembrokeshire/things-do-tenby", base: "tenby", count: 10 },
  { name: "Caerphilly Castle", category: "Castle", coords: [51.5761, -3.2204], description: "One of Britain's largest medieval castles, renowned for its vast water defences and iconic leaning tower.", website: "https://cadw.gov.wales/visit/places-to-visit/caerphilly-castle", base: "caerfilly", count: 6 },
  { name: "Flint Castle", category: "Castle", coords: [53.251790, -3.129982], description: "The first castle built by Edward I during his conquest of Wales in 1277.", website: "https://cadw.gov.wales/visit/places-to-visit/flint-castle", base: "flint", count: 10 },
  { name: "Gwrych Castle", category: "Castle", coords: [53.283262, -3.608089], description: "A striking 19th-century Gothic Revival castle overlooking the Irish Sea.", website: "https://gwrychcastle.co.uk/", base: "gwrych", count: 4 },
  { name: "Llangollen", category: "Town", coords: [52.9692, -3.1718], description: "A picturesque market town nestled in the Dee Valley.", website: "https://www.llangollen.org.uk", base: "llangollen", count: 9 },
  { name: "Snowdon (Yr Wyddfa), Eryri National Park", category: "National Park", coords: [53.0685, -4.0761], description: "The highest mountain in Wales and the iconic peak of Eryri National Park.", website: "https://snowdonia.gov.wales/", base: "snowdon", count: 7 },
  { name: "Beeston Castle", category: "Castle", coords: [53.1298, -2.6892], description: "A dramatic 13th-century royal fortress overlooking the Cheshire Plain.", website: "https://www.english-heritage.org.uk/visit/places/beeston-castle-and-woodland-park/", base: "beeston", count: 3 },
  { name: "Stokesay Castle", category: "Castle", coords: [52.430706, -2.831133], description: "One of England's finest fortified manor houses.", website: "https://www.english-heritage.org.uk/visit/places/stokesay-castle/", base: "stokesay", count: 5 },
  { name: "Ludlow Castle", category: "Castle", coords: [52.3662, -2.7188], description: "One of England's most important Norman fortresses.", website: "https://www.ludlowcastle.com/", base: "ludlow-castle", count: 8 },
  { name: "Valle Crucis Abbey", category: "Abbey", coords: [52.988714, -3.186365], description: "One of Wales' best-preserved Cistercian monasteries.", website: "https://cadw.gov.wales/visit/places-to-visit/valle-crucis-abbey", base: "valle-crucis-abbey", count: 4 },
  { name: "Pontcysyllte Aqueduct", category: "Aqueduct", coords: [52.9708, -3.0878], description: "A UNESCO World Heritage Site carrying the Llangollen Canal above the River Dee.", website: "https://www.pontcysyllte-aqueduct.co.uk/", base: "pontcysyllte-aqueduct", count: 5 },
  { name: "Tantallon Castle", category: "Castle", coords: [56.056661, -2.650164], description: "A dramatic coastal fortress overlooking the North Sea.", website: "https://www.historicenvironment.scot/visit-a-place/places/tantallon-castle/", base: "tantallon-castle", count: 7 },
  { name: "Edinburgh Castle", category: "Castle", coords: [55.9486, -3.1999], description: "Scotland's most iconic fortress, dominating the city from Castle Rock.", website: "https://www.edinburghcastle.scot/", base: "edinburgh-castle", count: 1 },
  { name: "Calton Hill", category: "Viewpoint", coords: [55.9559, -3.1825], description: "One of Edinburgh's most famous viewpoints.", website: "https://ewh.org.uk/calton-hill/", base: "calton-hill", count: 1 },
  { name: "Arthur's Seat", category: "Viewpoint", coords: [55.9445, -3.1619], description: "An extinct volcano rising above Edinburgh in Holyrood Park.", website: "https://www.historicenvironment.scot/visit-a-place/places/holyrood-park/", base: "arthurs-seat", count: 1 },
  { name: "Craigmillar Castle", category: "Castle", coords: [55.925932, -3.141344], description: "One of Scotland's best-preserved medieval castles.", website: "https://www.historicenvironment.scot/visit-a-place/places/craigmillar-castle/", base: "craigmillar-castle", count: 1 },
  {"name": "Talacre Lighthouse & Wales Coast Path", "category": "Coast", "coords": [53.35541, -3.318487], "description": "This section of the Wales Coast Path stretches from Chester to Prestatyn along the Dee Estuary and North Wales coast, passing salt marshes, mudflats, dunes and beaches rich in birdlife. The Grade II-listed Talacre Lighthouse overlooks Liverpool Bay.", "website": "https://www.walescoastpath.gov.uk/", "base": "talacre-lighthouse", "count": 15},
  {"name": "Kinder Scout, Peak District", "category": "National Park", "coords": [53.3847, -1.8756], "description": "Kinder Scout, rising to 636 metres, is the highest point in the Peak District National Park, renowned for its gritstone edges, peat moorlands, waterfalls and panoramic views.", "website": "https://www.peakdistrict.gov.uk/", "base": "kinder-scout", "count": 23},
  {"name": "Shrewsbury", "category": "Town", "coords": [52.7073, -2.7553], "description": "A medieval market town almost entirely encircled by the River Severn, renowned for its timber-framed buildings and historic streets, and the birthplace of Charles Darwin.", "website": "https://originalshrewsbury.co.uk/", "base": "shrewsberry", "count": 6},
  {"name": "Trentham Monkey Forest", "category": "Zoo", "coords": [52.95027249704286, -2.198193644391691], "description": "A 60-acre woodland where visitors can observe free-roaming Barbary macaques and learn about conservation.", "website": "https://monkey-forest.com", "base": "trentham-monkey-forest", "count": 11},
  {"name": "Chester Zoo", "category": "Zoo", "coords": [53.2266, -2.8848], "description": "A leading conservation zoo renowned for immersive habitats, international breeding, research, habitat restoration and education projects.", "website": "https://www.chesterzoo.org/", "base": "chester-zoo", "count": 5},
  {"name": "The Royal Crescent", "category": "Historic Architecture", "coords": [51.387148, -2.368064], "description": "A magnificent Georgian terrace of 30 townhouses designed by John Wood the Younger and built between 1767 and 1775, overlooking Royal Victoria Park in Bath.", "website": "https://www.visitbath.co.uk/things-to-do/the-royal-crescent-p56191", "base": "royal-crescent", "count": 1},
  {"name": "Long Mynd – Bur Way Viewpoint", "category": "National Landscape", "coords": [52.542906, -2.831605], "description": "A panoramic viewpoint in the Shropshire Hills overlooking the Long Mynd and Church Stretton, with dramatic valleys, wild moorland and excellent walking opportunities.", "website": "https://www.visitshropshirehills.co.uk/shropshire-hills/long-mynd-and-stiperstones", "base": "long-mynd-bur-way", "count": 12},
  {"name": "St Laurence's Church", "category": "Church", "coords": [52.5382177713211, -2.8087791493998644], "description": "A historic parish church in Church Stretton beneath the Long Mynd, with a sandstone tower, stained-glass windows and peaceful churchyard.", "website": "https://strettonparish.org.uk/st-laurences/", "base": "st-laurences-church", "count": 1},
  {"name": "St Laurence's Church (Saxon Church)", "category": "Church", "coords": [51.34704924157919, -2.253805915755273], "description": "A remarkably well-preserved Anglo-Saxon church, rediscovered in 1856 and celebrated for its distinctive architecture, narrow windows and decorative stonework.", "website": "https://saxonchurch.org.uk", "base": "st-laurence-saxon-church", "count": 1},
  {"name": "Bradford-on-Avon", "category": "Town", "coords": [51.3456, -2.2517], "description": "A historic Wiltshire market town on the River Avon, renowned for its medieval streets, stone buildings, Saxon church, Tithe Barn and 13th-century Town Bridge.", "website": "https://www.visitbath.co.uk/plan-your-visit/towns-and-villages/bradford-on-avon-p1920663", "base": "bradford-on-avon", "count": 10},
  {"name": "Cabot Tower", "category": "Historic Architecture", "coords": [51.453979, -2.606928], "description": "A 32-metre Victorian landmark on Brandon Hill, built in 1897 to commemorate John Cabot’s voyage to North America, offering panoramic views of Bristol.", "website": "https://visitbristol.co.uk/listing/cabot-tower-and-brandon-hill/2440101/", "base": "cabot-tower", "count": 10},
  {"name": "Conwy Castle", "category": "Castle", "coords": [53.28003399211935, -3.8260067313219817], "description": "A medieval fortress built for Edward I between 1283 and 1289, with eight massive towers overlooking the Conwy Estuary. Together with the town walls, it forms part of a UNESCO World Heritage Site.", "website": "https://cadw.gov.wales/visit/places-to-visit/conwy-castle", "base": "conwy-castle", "count": 10},
  {"name": "Holy Trinity Church", "category": "Church", "coords": [51.346690115723845, -2.2539352087631572], "description": "A well-preserved 12th-century Norman church.", "website": "https://en.wikipedia.org/wiki/Holy_Trinity_Church,_Bradford-on-Avon", "base": "holy-trinity-stratford", "count": 10},
  {"name": "Wales Coast Path – Prestatyn", "category": "Coast", "coords": [53.34328816971176, -3.4098401338756656], "description": "The northern section of the Wales Coast Path", "website": "https://www.walescoastpath.gov.uk/", "base": "prestatyn-coast-path", "count": 10},
  {"name": "Big Ben (Elizabeth Tower)", "category": "Historic Architecture", "coords": [51.5008027501677, -0.12463514571886651], "description": "The iconic Gothic Revival clock tower of the Palace of Westminster, completed in 1859 and home to the Great Bell known as Big Ben.", "website": "https://www.parliament.uk/bigben", "base": "big-ben", "count": 1},
  {"name": "Port Sunlight", "category": "Town", "coords": [53.350237351908866, -2.99619411386283], "description": "A model village founded in 1888 by William Hesketh Lever for soap factory workers, renowned for Arts and Crafts architecture, gardens and the Lady Lever Art Gallery.", "website": "https://portsunlightvillage.com/", "base": "port-sunlight", "count": 10},
  {"name": "Castlefield", "category": "Historic Architecture", "coords": [53.473940217273395, -2.253159632457775], "description": "The historic heart of Manchester, featuring the site of the Roman fort of Mamucium, restored canals, Victorian warehouses and railway viaducts.", "website": "https://www.visitmanchester.com/listing/castlefield/27422101/", "base": "castlefield", "count": 1},
  {"name": "Earl's Hill", "category": "National Landscape", "coords": [52.637993390898494, -2.8741504331075944], "description": "A prominent hill in the Shropshire Hills National Landscape, offering panoramic views, woodland, heathland and opportunities for walking and wildlife photography.", "website": "https://www.shropshirewildlifetrust.org.uk/nature-reserves/earls-and-pontesford-hill", "base": "earls-hill", "count": 10}
];

const verifiedPhotoCounts = {
  "arthurs-seat": 1,
  "beeston": 3,
  "caerfilly": 6,
  "chester-zoo": 5,
  "clifford": 4,
  "craigmillar-castle": 1,
  "edinburgh-castle": 1,
  "flint": 10,
  "gwrych": 4,
  "kinder-scout": 23,
  "llangollen": 9,
  "long-mynd-bur-way": 12,
  "ludlow-castle": 8,
  "minster": 10,
  "pontcysyllte-aqueduct": 5,
  "royal-crescent": 1,
  "shrewsberry": 6,
  "snowdon": 7,
  "stokesay": 5,
  "talacre-lighthouse": 15,
  "tantallon-castle": 7,
  "tenby": 11,
  "trentham-monkey-forest": 11,
  "valle-crucis-abbey": 4
};

const photoAliases = {
  "york-minster": "minster",
  "cliffords-tower": "clifford",
  "beeston-castle": "beeston",
  "caerphilly": "caerfilly",
  "caerphilly-castle": "caerfilly",
  "flint-castle": "flint",
  "gwrych-castle": "gwrych",
  "shrewsbury": "shrewsberry",
  "stokesay-castle": "stokesay"
};

places.forEach(place => {
  place.base = photoAliases[place.base] || place.base;

  if (Object.hasOwn(verifiedPhotoCounts, place.base)) {
    place.count = verifiedPhotoCounts[place.base];
  }
});
