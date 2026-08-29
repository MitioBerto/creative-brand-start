import type { Locale } from "@/config/brand";
import type {
  GuidedAnswers,
  GuidedOptionItem,
  GuidedQuestionConfig,
  TechnicalTerm,
} from "@/types/guided";

// =========================================================================
// GLOSSARY OF TECHNICAL TERMS (Individual ⓘ Modals)
// Short, conversational, beginner-friendly explanations with "Entendido"
// =========================================================================
export const GLOSSARY_TERMS: Record<string, TechnicalTerm> = {
  moq: {
    id: "moq",
    termKey: "MOQ",
    title: {
      en: "What does MOQ mean?",
      es: "¿Qué significa MOQ?",
    },
    explanation: {
      en: "MOQ stands for Minimum Order Quantity. It is the minimum number of units a factory or workshop agrees to produce in a single order.",
      es: "MOQ significa 'Cantidad Mínima de Pedido'. Es el número mínimo de piezas que una fábrica o taller acepta confeccionar en un encargo.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  gsm: {
    id: "gsm",
    termKey: "GSM / Gramaje",
    title: {
      en: "What is GSM / Fabric Weight?",
      es: "¿Qué es el GSM o Gramaje?",
    },
    explanation: {
      en: "It measures how much a fabric weighs per square meter. A higher number means the fabric is thicker, sturdier, and holds its shape better.",
      es: "Indica si un tejido es más ligero o más pesado (gramos por metro cuadrado). Cuanto mayor es el número, más grueso y con más cuerpo se siente.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  denim: {
    id: "denim",
    termKey: "Denim",
    title: {
      en: "What is Denim?",
      es: "¿Qué es el Denim?",
    },
    explanation: {
      en: "It is the sturdy, durable cotton fabric traditionally used to make jeans and jackets. It has great structure and lasts for years.",
      es: "Es el tejido que normalmente se utiliza para hacer vaqueros y chaquetas. Tiene mucho cuerpo, gran resistencia y envejece con carácter.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  selvedge: {
    id: "selvedge",
    termKey: "Selvedge / Denim Crudo",
    title: {
      en: "What is Selvedge Denim?",
      es: "¿Qué es el Selvedge o Denim Crudo?",
    },
    explanation: {
      en: "Denim woven on traditional vintage shuttle looms with tightly bound, clean self-finished edges that do not fray.",
      es: "Denim tejido en telares tradicionales antiguos con bordes limpios y reforzados en la costura que evitan que se deshilache.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  algodon: {
    id: "algodon",
    termKey: "Algodón",
    title: {
      en: "What is 100% Cotton?",
      es: "¿Qué es el Algodón 100%?",
    },
    explanation: {
      en: "A natural, breathable plant fiber that is soft on the skin and perfect for everyday comfortable garments.",
      es: "Una fibra vegetal natural muy suave y transpirable, perfecta para prendas cómodas de uso diario.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  algodon_grueso: {
    id: "algodon_grueso",
    termKey: "Heavyweight Cotton",
    title: {
      en: "What is Heavyweight Cotton?",
      es: "¿Qué es el Algodón Grueso?",
    },
    explanation: {
      en: "A denser, thicker cotton weave that does not feel flimsy, does not become transparent, and holds a crisp silhouette.",
      es: "Un algodón más denso y pesado que no transparenta, mantiene una caída recta y elegante y aporta un acabado de alta gama.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  jersey: {
    id: "jersey",
    termKey: "Punto Jersey",
    title: {
      en: "What is Jersey Fabric?",
      es: "¿Qué es el Punto Jersey?",
    },
    explanation: {
      en: "A lightweight, flexible knit fabric with natural stretch, classic for comfortable t-shirts.",
      es: "Un tejido de punto elástico, suave y ligero, utilizado comúnmente en la mayoría de camisetas cómodas.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  felpa: {
    id: "felpa",
    termKey: "Felpa / French Terry",
    title: {
      en: "What is Fleece / French Terry?",
      es: "¿Qué es la Felpa / French Terry?",
    },
    explanation: {
      en: "A cozy knit fabric with soft loops inside (French Terry) or a brushed fluffy interior, typical of quality hoodies.",
      es: "Un tejido cálido y cómodo con rizo o acabado suave por dentro, clásico de las sudaderas de calidad.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  nylon: {
    id: "nylon",
    termKey: "Nylon",
    title: {
      en: "What is Nylon?",
      es: "¿Qué es el Nylon?",
    },
    explanation: {
      en: "A strong, lightweight synthetic fabric that resists abrasion and naturally repels wind and light rain.",
      es: "Un material sintético muy resistente al roce, muy ligero y que repele el viento y el agua.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  lino: {
    id: "lino",
    termKey: "Lino",
    title: {
      en: "What is Linen?",
      es: "¿Qué es el Lino?",
    },
    explanation: {
      en: "A fresh natural plant fabric known for its breathability, relaxed texture, and summer comfort.",
      es: "Un tejido vegetal muy fresco y transpirable, con una textura natural y elegante, perfecto para climas cálidos.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  lana: {
    id: "lana",
    termKey: "Lana",
    title: {
      en: "What is Wool?",
      es: "¿Qué es la Lana?",
    },
    explanation: {
      en: "A natural insulating fiber that keeps you warm in cold weather, breathes well, and offers great structure for jackets and coats.",
      es: "Una fibra natural aislante y cálida, ideal para abrigos, chaquetas y trajes de corte elegante.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  seda: {
    id: "seda",
    termKey: "Seda Natural",
    title: {
      en: "What is Natural Silk?",
      es: "¿Qué es la Seda Natural?",
    },
    explanation: {
      en: "A noble natural fiber with a smooth surface, subtle sheen, and fluid, elegant drape.",
      es: "Un tejido noble muy suave al tacto, con un brillo delicado y una caída elegante y fluida.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  satin: {
    id: "satin",
    termKey: "Satén / Raso",
    title: {
      en: "What is Satin?",
      es: "¿Qué es el Satén?",
    },
    explanation: {
      en: "A glossy, silky-smooth fabric weave that reflects light gracefully and feels silky to the touch.",
      es: "Un tejido brillante y muy suave que refleja la luz con elegancia y resbala suavemente sobre la piel.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  viscosa: {
    id: "viscosa",
    termKey: "Viscosa / Rayón",
    title: {
      en: "What is Viscose?",
      es: "¿Qué es la Viscosa?",
    },
    explanation: {
      en: "A lightweight fabric made from natural cellulose, celebrated for its silky touch, softness, and flowing drape.",
      es: "Un tejido ligero de origen vegetal muy suave, fresco y con una caída con mucho movimiento.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  modal: {
    id: "modal",
    termKey: "Modal",
    title: {
      en: "What is Modal?",
      es: "¿Qué es el Modal?",
    },
    explanation: {
      en: "An ultra-soft bio-based fiber made from beech wood. It resists shrinking and feels softer than regular cotton.",
      es: "Una fibra natural extraída de la madera, ultrasuave al tacto, que no encoge y aporta máxima comodidad.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  terciopelo: {
    id: "terciopelo",
    termKey: "Terciopelo",
    title: {
      en: "What is Velvet?",
      es: "¿Qué es el Terciopelo?",
    },
    explanation: {
      en: "A soft, plush fabric with a short dense pile that reflects light with depth and sophistication.",
      es: "Un tejido con superficie de pelito corto muy suave, denso y con reflejos de luz elegantes.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  chiffon: {
    id: "chiffon",
    termKey: "Gasa / Chiffon",
    title: {
      en: "What is Chiffon / Gauze?",
      es: "¿Qué es la Gasa / Chiffon?",
    },
    explanation: {
      en: "A sheer, airy, and lightweight fabric that creates ethereal layers and floating movement.",
      es: "Un tejido semitransparente, muy ligero y vaporoso que aporta movimiento y delicadeza.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  encaje: {
    id: "encaje",
    termKey: "Encaje",
    title: {
      en: "What is Lace?",
      es: "¿Qué es el Encaje?",
    },
    explanation: {
      en: "An openwork delicate fabric patterned with decorative floral or geometric motifs.",
      es: "Un tejido calado con dibujos decorativos que crea transparencias y detalles refinados.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  piel: {
    id: "piel",
    termKey: "Piel Natural",
    title: {
      en: "What is Genuine Leather?",
      es: "¿Qué es la Piel Natural?",
    },
    explanation: {
      en: "A durable and flexible natural material that molds to your body and develops a rich patina over years of use.",
      es: "Un material natural resistente y flexible que se adapta con el uso y gana belleza con los años.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  cuero_vegetal: {
    id: "cuero_vegetal",
    termKey: "Curtición Vegetal",
    title: {
      en: "What is Vegetable-Tanned Leather?",
      es: "¿Qué es la Curtición Vegetal?",
    },
    explanation: {
      en: "Leather treated purely with natural plant bark and extracts, completely free from harsh chemical chrome.",
      es: "Cuero tratado artesanalmente solo con extractos de plantas y cortezas, sin productos químicos agresivos.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  suede: {
    id: "suede",
    termKey: "Suede / Piel Vuelta",
    title: {
      en: "What is Suede?",
      es: "¿Qué es el Suede o Piel Vuelta?",
    },
    explanation: {
      en: "Leather buffed on the inside surface to create a velvety, soft, and flexible texture.",
      es: "Piel con la superficie lijada para lograr un tacto aterciopelado, muy suave y flexible.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  canvas: {
    id: "canvas",
    termKey: "Canvas / Lona",
    title: {
      en: "What is Canvas?",
      es: "¿Qué es el Canvas o Lona?",
    },
    explanation: {
      en: "A heavy-duty, plain-woven cotton fabric widely used for sturdy bags, jackets, and shoes.",
      es: "Es una tela fuerte y resistente que se utiliza mucho en bolsos, mochilas, zapatillas y chaquetas.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  mesh: {
    id: "mesh",
    termKey: "Malla Técnica / Mesh",
    title: {
      en: "What is Technical Mesh?",
      es: "¿Qué es la Malla Técnica / Mesh?",
    },
    explanation: {
      en: "A breathable, perforated synthetic fabric designed to let air flow freely in sneakers and activewear.",
      es: "Un tejido sintético microperforado muy ligero y transpirable, clásico en sneakers deportivos.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  piel_sintetica: {
    id: "piel_sintetica",
    termKey: "Piel Sintética / Vegana",
    title: {
      en: "What is Vegan / Faux Leather?",
      es: "¿Qué es la Piel Sintética / Vegana?",
    },
    explanation: {
      en: "An animal-free alternative created from plant polymers or recycled synthetics that mimics the look of leather.",
      es: "Un material sin origen animal que imita el aspecto y tacto del cuero tradicional.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  vermeil: {
    id: "vermeil",
    termKey: "Gold Vermeil",
    title: {
      en: "What is Gold Vermeil?",
      es: "¿Qué es el Gold Vermeil?",
    },
    explanation: {
      en: "High-grade 925 sterling silver coated with a thick layer of real 18k or 24k gold. It lasts much longer than regular plating.",
      es: "Es plata de ley 925 cubierta con una capa gruesa de oro auténtico. Dura mucho más que un baño simple.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  plata_925: {
    id: "plata_925",
    termKey: "Plata de Ley 925",
    title: {
      en: "What is 925 Sterling Silver?",
      es: "¿Qué es la Plata de Ley 925?",
    },
    explanation: {
      en: "The global benchmark for jewelry: 92.5% pure silver alloyed with copper for durability so it won't easily bend.",
      es: "El estándar mundial de joyería: 92,5% de plata pura combinada para que la joya no se deforme.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  oro_macizo: {
    id: "oro_macizo",
    termKey: "Oro Macizo",
    title: {
      en: "What is Solid Gold?",
      es: "¿Qué es el Oro Macizo?",
    },
    explanation: {
      en: "Real gold throughout the entire structure of the piece (not a surface coat). It will never peel or lose value.",
      es: "Oro auténtico en toda la estructura de la joya, no una capa superficial. No se desgasta ni pierde nunca su color.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  acero: {
    id: "acero",
    termKey: "Acero Quirúrgico",
    title: {
      en: "What is Surgical Stainless Steel?",
      es: "¿Qué es el Acero Quirúrgico?",
    },
    explanation: {
      en: "A tough, hypoallergenic metal that does not rust, tarnish, or react to water or sweat.",
      es: "Un metal hipoalergénico muy resistente que no se raya, no se oxida y se puede mojar sin perder color.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  platino: {
    id: "platino",
    termKey: "Platino",
    title: {
      en: "What is Platinum?",
      es: "¿Qué es el Platino?",
    },
    explanation: {
      en: "One of the rarest, heaviest, and most durable precious metals with a naturally bright silver-white luster.",
      es: "Uno de los metales preciosos más exclusivos, pesados y resistentes del mundo, de brillo blanco natural.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  laton: {
    id: "laton",
    termKey: "Latón Bañado",
    title: {
      en: "What is Plated Brass?",
      es: "¿Qué es el Latón Bañado?",
    },
    explanation: {
      en: "An affordable, easy-to-sculpt base metal coated in gold or silver, common for starting a fashion jewelry line.",
      es: "Un metal base accesible y fácil de modelar, cubierto con un baño dorado o plateado para bisutería fina.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  preorder: {
    id: "preorder",
    termKey: "Pre-order / Preventa",
    title: {
      en: "What is Pre-Order?",
      es: "¿Qué es el Pre-Order o Preventa?",
    },
    explanation: {
      en: "Selling items first and producing them afterwards. This way you manufacture only what customers paid for, without risking money on unsold inventory.",
      es: "Vender las prendas antes de fabricarlas. Te permite producir solo lo que tus clientes ya han comprado, sin arriesgar dinero en stock sobrante.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  capsule: {
    id: "capsule",
    termKey: "Colección Cápsula",
    title: {
      en: "What is a Capsule Collection?",
      es: "¿Qué es una Colección Cápsula?",
    },
    explanation: {
      en: "A tight, focused drop of 3 to 6 matching items designed to be mixed and matched together.",
      es: "Una pequeña colección de 3 a 6 prendas o piezas que combinan perfectamente entre sí para lanzar una marca.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  sample: {
    id: "sample",
    termKey: "Muestra / Prototipo",
    title: {
      en: "What is a Production Sample?",
      es: "¿Qué es una Muestra o Sample?",
    },
    explanation: {
      en: "The single initial piece made by a workshop so you can inspect the fit, fabric, and finishing before authorizing full production.",
      es: "La primera pieza de prueba que elabora el taller para que compruebes que el tejido y el corte quedan perfectos antes de fabricar las demás.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  herrajes: {
    id: "herrajes",
    termKey: "Herrajes Metálicos",
    title: {
      en: "What are Hardware Components?",
      es: "¿Qué son los Herrajes Metálicos?",
    },
    explanation: {
      en: "All metal hardware pieces on an accessory: buckles, zippers, snaps, rings, rivets, and hooks.",
      es: "Todas las piezas de metal que lleva un producto: cremalleras, hebillas, mosquetones, anillas y remaches.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  ballenas: {
    id: "ballenas",
    termKey: "Ballenas / Estructura",
    title: {
      en: "What is Internal Boning?",
      es: "¿Qué son las Ballenas Internas?",
    },
    explanation: {
      en: "Flexible internal strips sewn inside a garment (like a corset) to hold structure and sculpt the silhouette.",
      es: "Varillas flexibles cosidas dentro de una prenda (como un corsé) para darle firmeza y esculpir la silueta.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  bespoke: {
    id: "bespoke",
    termKey: "Bespoke / Hecho a Medida",
    title: {
      en: "What is Bespoke?",
      es: "¿Qué significa Bespoke?",
    },
    explanation: {
      en: "An exclusive garment or piece created entirely by hand from scratch to a customer's individual body measurements.",
      es: "Una prenda o pieza exclusiva creada completamente a mano desde cero para las medidas exactas de un cliente.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  cera_perdida: {
    id: "cera_perdida",
    termKey: "Fundición a la Cera Perdida",
    title: {
      en: "What is Lost-Wax Casting?",
      es: "¿Qué es la Cera Perdida?",
    },
    explanation: {
      en: "A traditional jeweler's technique where the piece is first sculpted in wax, then burned away and replaced with molten precious metal.",
      es: "Una técnica clásica de joyería donde la joya se modela primero en cera y luego se sustituye por metal fundido para obtener una pieza maciza.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  vintage_wash: {
    id: "vintage_wash",
    termKey: "Lavado Vintage",
    title: {
      en: "What is Vintage Wash?",
      es: "¿Qué es el Lavado Vintage?",
    },
    explanation: {
      en: "A washing treatment using enzymes or soft minerals to soften the fabric and give it a subtle, faded retro look.",
      es: "Un proceso de lavado especial que suaviza el tejido y le da un aspecto ligeramente desgastado y retro muy atractivo.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  remaches: {
    id: "remaches",
    termKey: "Remaches de Cobre",
    title: {
      en: "What are Copper Rivets?",
      es: "¿Qué son los Remaches?",
    },
    explanation: {
      en: "Small metal studs placed on the corners of denim pockets to reinforce stress points and prevent tearing.",
      es: "Pequeñas piezas metálicas en las esquinas de los bolsillos del pantalón vaquero para reforzar las costuras.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  circonitas: {
    id: "circonitas",
    termKey: "Circonitas",
    title: {
      en: "What is Cubic Zirconia?",
      es: "¿Qué son las Circonitas?",
    },
    explanation: {
      en: "Brilliant synthetic stones cut to look like diamonds with high sparkle at an accessible cost.",
      es: "Piedras sintéticas con un brillo muy parecido al diamante pero a un coste accesible para empezar.",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
  diamantes_gemas: {
    id: "diamantes_gemas",
    termKey: "Piedras Preciosas",
    title: {
      en: "What are Natural Gemstones?",
      es: "¿Qué son las Piedras Naturales?",
    },
    explanation: {
      en: "Authentic minerals and gemstones (like sapphire, emerald, ruby, or diamonds) mined from nature.",
      es: "Minerales y gemas auténticas de la naturaleza (como zafiros, esmeraldas, rubíes o diamantes).",
    },
    action: {
      en: "Understood",
      es: "Entendido",
    },
  },
};

// =========================================================================
// QUESTION 0: SECTOR (Shared Fixed First Question)
// "¿En qué mundo nace tu marca?"
// =========================================================================
export const SECTOR_QUESTION: GuidedQuestionConfig = {
  stepNumber: 0,
  categoryTag: {
    en: "ORIGIN & SECTOR",
    es: "ORIGEN Y SECTOR",
  },
  title: {
    en: "Where does your brand begin?",
    es: "¿En qué mundo nace tu marca?",
  },
  subtitle: {
    en: "Choose the universe of your initial collection.",
    es: "Elige el universo de tu primera colección.",
  },
  options: [
    {
      id: "apparel",
      iconName: "Shirt",
      title: { en: "Clothing & Apparel", es: "Ropa" },
    },
    {
      id: "footwear",
      iconName: "Footprints",
      title: { en: "Footwear & Shoes", es: "Calzado" },
    },
    {
      id: "couture",
      iconName: "Scissors",
      title: { en: "Haute Couture & Atelier", es: "Alta costura" },
    },
    {
      id: "leather",
      iconName: "Briefcase",
      title: { en: "Bags & Leather Goods", es: "Accesorios y marroquinería" },
    },
    {
      id: "jewelry",
      iconName: "Gem",
      title: { en: "Jewelry & Precious Metals", es: "Joyería" },
    },
  ],
};

// =========================================================================
// DYNAMIC QUESTION RESOLVER (10 Strict Questions per Path)
// =========================================================================
export function getGuidedQuestion(stepIndex: number, answers: GuidedAnswers): GuidedQuestionConfig {
  const sector = answers.sector || "apparel";
  const piece = answers.piece || "tshirt";

  // STEP 0: SECTOR SELECTION
  if (stepIndex === 0) {
    return SECTOR_QUESTION;
  }

  // =======================================================================
  // PATH A: ROPA / APPAREL
  // =======================================================================
  if (sector === "apparel") {
    switch (stepIndex) {
      // 1. PRODUCT SELECTION (ROPA)
      case 1:
        return {
          stepNumber: 1,
          categoryTag: { en: "PRODUCT", es: "PRODUCTO" },
          title: {
            en: "What do you want to create?",
            es: "¿Qué quieres crear?",
          },
          options: [
            { id: "tshirt", iconName: "Shirt", title: { en: "T-Shirt", es: "Camiseta" } },
            {
              id: "hoodie",
              iconName: "Flame",
              title: { en: "Hoodie or Sweatshirt", es: "Sudadera" },
            },
            { id: "jeans", iconName: "Layers", title: { en: "Jeans", es: "Vaqueros" } },
            {
              id: "pants",
              iconName: "Maximize2",
              title: { en: "Pants & Trousers", es: "Pantalón" },
            },
            {
              id: "jacket",
              iconName: "Shield",
              title: { en: "Jacket or Outerwear", es: "Chaqueta" },
            },
            { id: "shirt", iconName: "Sparkles", title: { en: "Button-up Shirt", es: "Camisa" } },
            { id: "dress", iconName: "Scissors", title: { en: "Dress", es: "Vestido" } },
            { id: "skirt", iconName: "Sun", title: { en: "Skirt", es: "Falda" } },
            { id: "top", iconName: "Feather", title: { en: "Top", es: "Top" } },
            {
              id: "other_piece",
              iconName: "Sparkles",
              title: { en: "Other garment", es: "Otra prenda" },
              isCustomInput: true,
            },
          ],
        };

      // 2. FIT / FORM / TYPE (Dynamic per Piece)
      case 2:
        if (piece === "jeans") {
          return {
            stepNumber: 2,
            categoryTag: { en: "FIT & SILHOUETTE", es: "FORMA Y CORTE" },
            title: {
              en: "How do you want the jeans to fit?",
              es: "¿Cómo quieres que sea la forma del vaquero?",
            },
            options: [
              {
                id: "straight",
                iconName: "Maximize2",
                title: { en: "Classic Straight Fit", es: "Corte recto clásico" },
              },
              {
                id: "wide_baggy",
                iconName: "Boxes",
                title: { en: "Wide & Relaxed (Baggy)", es: "Ancho y relajado (Baggy)" },
              },
              {
                id: "slim_fit",
                iconName: "Scissors",
                title: { en: "Slim Fit", es: "Ajustado (Slim)" },
              },
              {
                id: "bootcut",
                iconName: "Layers",
                title: { en: "Bootcut / Flared", es: "Acampanado (Bootcut)" },
              },
              {
                id: "other_fit",
                iconName: "Sparkles",
                title: { en: "Other cut", es: "Otro corte" },
                isCustomInput: true,
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        if (piece === "hoodie") {
          return {
            stepNumber: 2,
            categoryTag: { en: "SWEATSHIRT TYPE", es: "TIPO DE SUDADERA" },
            title: {
              en: "What type of sweatshirt do you want?",
              es: "¿Qué tipo de sudadera quieres crear?",
            },
            options: [
              {
                id: "hoodie_classic",
                iconName: "Flame",
                title: { en: "Classic Pullover Hoodie", es: "Con capucha clásica (Hoodie)" },
              },
              {
                id: "crewneck",
                iconName: "Shirt",
                title: { en: "Crewneck (No hood)", es: "Cuello redondo sin capucha" },
              },
              {
                id: "zip_hoodie",
                iconName: "Shield",
                title: { en: "Full Zip-up Hoodie", es: "Con cremallera frontal" },
              },
              {
                id: "half_zip",
                iconName: "Layers",
                title: { en: "Half-Zip collar", es: "Cuello con media cremallera" },
              },
              {
                id: "other_hoodie",
                iconName: "Sparkles",
                title: { en: "Other type", es: "Otro tipo" },
                isCustomInput: true,
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        if (piece === "jacket") {
          return {
            stepNumber: 2,
            categoryTag: { en: "JACKET STYLE", es: "TIPO DE CHAQUETA" },
            title: {
              en: "What style of jacket do you envision?",
              es: "¿Qué tipo de chaqueta quieres crear?",
            },
            options: [
              {
                id: "workwear_chore",
                iconName: "Shield",
                title: { en: "Workwear / Chore Jacket", es: "Chaqueta de trabajo (Workwear)" },
              },
              {
                id: "bomber",
                iconName: "Layers",
                title: { en: "Bomber Jacket", es: "Cazadora Bomber" },
              },
              {
                id: "denim_jacket",
                iconName: "Sparkles",
                title: { en: "Denim Jacket", es: "Chaqueta vaquera" },
              },
              {
                id: "overcoat_trench",
                iconName: "Crown",
                title: { en: "Overcoat or Trench", es: "Abrigo o gabardina" },
              },
              {
                id: "puffer",
                iconName: "Boxes",
                title: { en: "Puffer / Padded Jacket", es: "Chaqueta acolchada (Puffer)" },
              },
              {
                id: "other_jacket",
                iconName: "Scissors",
                title: { en: "Other style", es: "Otro estilo" },
                isCustomInput: true,
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        if (piece === "dress" || piece === "skirt") {
          return {
            stepNumber: 2,
            categoryTag: { en: "LENGTH & TYPE", es: "TIPO Y LARGO" },
            title: {
              en: "What length and style do you prefer?",
              es: "¿Qué tipo y largo prefieres?",
            },
            options: [
              {
                id: "mini",
                iconName: "Scissors",
                title: { en: "Short (Mini)", es: "Corto (Mini)" },
              },
              {
                id: "midi",
                iconName: "Maximize2",
                title: { en: "Mid-length (Midi)", es: "A media pierna (Midi)" },
              },
              {
                id: "maxi",
                iconName: "Crown",
                title: { en: "Long (Maxi)", es: "Largo hasta los pies (Maxi)" },
              },
              {
                id: "wrap",
                iconName: "Layers",
                title: { en: "Wrap / Crossed", es: "Cruzado (Wrap)" },
              },
              {
                id: "other_dress_type",
                iconName: "Sparkles",
                title: { en: "Other type", es: "Otro tipo" },
                isCustomInput: true,
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        // Default T-Shirt / Shirt / Pants / Top
        return {
          stepNumber: 2,
          categoryTag: { en: "FIT & SILHOUETTE", es: "CÓMO QUEDA" },
          title: {
            en: "How do you want it to fit on the body?",
            es: "¿Cómo quieres que quede puesta?",
          },
          options: [
            {
              id: "fitted",
              iconName: "Scissors",
              title: { en: "Fitted & close to body", es: "Ajustada al cuerpo" },
            },
            {
              id: "regular",
              iconName: "Shirt",
              title: { en: "Classic regular fit", es: "Normal y clásica" },
            },
            {
              id: "relaxed_boxy",
              iconName: "Maximize2",
              title: { en: "Relaxed & loose (Boxy)", es: "Ancha (Boxy fit)" },
            },
            {
              id: "oversized",
              iconName: "Boxes",
              title: { en: "Very loose (Oversized)", es: "Muy ancha (Oversized)" },
            },
            {
              id: "other_fit_gen",
              iconName: "Sparkles",
              title: { en: "Other fit", es: "Otro corte" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 3. MATERIAL SYSTEM (Deeply tailored per product)
      case 3:
        if (piece === "jeans") {
          return {
            stepNumber: 3,
            categoryTag: { en: "DENIM FABRIC", es: "TIPO DE DENIM" },
            title: {
              en: "What type of denim would you like?",
              es: "¿Qué tipo de tejido denim te gustaría usar?",
            },
            options: [
              {
                id: "denim_100_cotton",
                iconName: "Layers",
                title: { en: "100% Cotton Rigid Denim", es: "Denim 100% algodón resistente" },
                termId: "denim",
              },
              {
                id: "denim_stretch",
                iconName: "Feather",
                title: { en: "Comfort Stretch Denim", es: "Denim con elasticidad cómoda" },
                termId: "denim",
              },
              {
                id: "denim_selvedge",
                iconName: "Crown",
                title: { en: "Japanese / Selvedge Denim", es: "Denim Selvedge artesanal" },
                termId: "selvedge",
              },
              {
                id: "denim_organic",
                iconName: "Leaf",
                title: { en: "Organic Eco Cotton Denim", es: "Denim de algodón orgánico" },
              },
              {
                id: "other_denim",
                iconName: "Sparkles",
                title: { en: "Other material", es: "Otro material" },
                isCustomInput: true,
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        if (piece === "hoodie") {
          return {
            stepNumber: 3,
            categoryTag: { en: "MATERIAL", es: "MATERIAL" },
            title: {
              en: "What material would you like for your hoodie?",
              es: "¿Qué material te gustaría usar para tu sudadera?",
            },
            options: [
              {
                id: "cotton_100",
                iconName: "Shirt",
                title: { en: "100% Pure Cotton", es: "Algodón 100%" },
                termId: "algodon",
              },
              {
                id: "brushed_fleece",
                iconName: "Flame",
                title: {
                  en: "Brushed Fleece (Warm & plush)",
                  es: "Felpa perchada (muy suave y cálida)",
                },
                termId: "felpa",
              },
              {
                id: "french_terry",
                iconName: "Layers",
                title: { en: "French Terry (Loopback)", es: "French Terry (rizo interior fresco)" },
                termId: "felpa",
              },
              {
                id: "cotton_blend",
                iconName: "Boxes",
                title: { en: "Cotton & Poly blend", es: "Mezcla de algodón y poliéster" },
              },
              {
                id: "other_hoodie_mat",
                iconName: "Sparkles",
                title: { en: "Other material", es: "Otro material" },
                isCustomInput: true,
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        if (piece === "jacket") {
          return {
            stepNumber: 3,
            categoryTag: { en: "OUTER MATERIAL", es: "MATERIAL EXTERIOR" },
            title: {
              en: "What do you want on the outside of your jacket?",
              es: "¿Qué material te gustaría en la parte exterior?",
            },
            options: [
              {
                id: "cotton_twill",
                iconName: "Shirt",
                title: { en: "Heavy Cotton Twill", es: "Algodón grueso / Sarga" },
                termId: "algodon_grueso",
              },
              {
                id: "denim",
                iconName: "Layers",
                title: { en: "Denim", es: "Denim vaquero" },
                termId: "denim",
              },
              {
                id: "wool",
                iconName: "Sun",
                title: { en: "Warm Wool", es: "Lana abrigada" },
                termId: "lana",
              },
              {
                id: "nylon",
                iconName: "Shield",
                title: { en: "Weatherproof Nylon", es: "Nylon impermeable" },
                termId: "nylon",
              },
              {
                id: "genuine_leather",
                iconName: "Briefcase",
                title: { en: "Genuine Leather", es: "Piel auténtica" },
                termId: "piel",
              },
              {
                id: "suede",
                iconName: "Sun",
                title: { en: "Suede / Soft leather", es: "Piel vuelta / Suede" },
                termId: "suede",
              },
              {
                id: "canvas",
                iconName: "Box",
                title: { en: "Sturdy Canvas", es: "Lona resistente (Canvas)" },
                termId: "canvas",
              },
              {
                id: "vegan_leather",
                iconName: "Leaf",
                title: { en: "Faux / Vegan Leather", es: "Piel sintética o vegana" },
                termId: "piel_sintetica",
              },
              {
                id: "other_jacket_mat",
                iconName: "Sparkles",
                title: { en: "Other material", es: "Otro material" },
                isCustomInput: true,
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        if (piece === "dress" || piece === "skirt") {
          return {
            stepNumber: 3,
            categoryTag: { en: "FABRIC & MATERIAL", es: "MATERIAL" },
            title: {
              en: "What fabric would you like for your dress?",
              es: "¿Qué tejido te gustaría usar para tu prenda?",
            },
            options: [
              {
                id: "cotton",
                iconName: "Shirt",
                title: { en: "Soft Cotton", es: "Algodón suave" },
                termId: "algodon",
              },
              {
                id: "linen",
                iconName: "Sun",
                title: { en: "Fresh Linen", es: "Lino fresco" },
                termId: "lino",
              },
              {
                id: "silk",
                iconName: "Feather",
                title: { en: "100% Natural Silk", es: "Seda natural" },
                termId: "seda",
              },
              {
                id: "satin",
                iconName: "Sparkles",
                title: { en: "Glossy Satin", es: "Satén brillante" },
                termId: "satin",
              },
              {
                id: "viscose",
                iconName: "Layers",
                title: { en: "Flowing Viscose", es: "Viscosa fluida" },
                termId: "viscosa",
              },
              {
                id: "velvet",
                iconName: "Crown",
                title: { en: "Rich Velvet", es: "Terciopelo" },
                termId: "terciopelo",
              },
              {
                id: "chiffon",
                iconName: "Feather",
                title: { en: "Airy Chiffon / Gauze", es: "Gasa o Chiffon vaporoso" },
                termId: "chiffon",
              },
              {
                id: "lace",
                iconName: "Scissors",
                title: { en: "Delicate Lace", es: "Encaje delicado" },
                termId: "encaje",
              },
              {
                id: "other_dress_mat",
                iconName: "Sparkles",
                title: { en: "Other material", es: "Otro material" },
                isCustomInput: true,
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        // Default T-Shirt / Shirt / Pants / Top
        return {
          stepNumber: 3,
          categoryTag: { en: "FABRIC & MATERIAL", es: "MATERIAL" },
          title: {
            en: "What material would you like to use?",
            es: "¿Qué material te gustaría usar?",
          },
          options: [
            {
              id: "cotton_100",
              iconName: "Shirt",
              title: { en: "100% Pure Cotton", es: "Algodón 100% suave" },
              termId: "algodon",
            },
            {
              id: "heavy_cotton",
              iconName: "Layers",
              title: { en: "Heavyweight Cotton", es: "Algodón grueso con cuerpo" },
              termId: "algodon_grueso",
            },
            {
              id: "jersey_knit",
              iconName: "Feather",
              title: { en: "Jersey Knit", es: "Punto jersey elástico" },
              termId: "jersey",
            },
            {
              id: "modal",
              iconName: "Sparkles",
              title: { en: "Ultra-soft Modal", es: "Modal ultrasuave" },
              termId: "modal",
            },
            {
              id: "linen",
              iconName: "Sun",
              title: { en: "Fresh Linen", es: "Lino fresco" },
              termId: "lino",
            },
            {
              id: "cotton_blend",
              iconName: "Boxes",
              title: { en: "Cotton Blend", es: "Mezcla de algodón" },
            },
            {
              id: "other_fabric",
              iconName: "Sparkles",
              title: { en: "Other material", es: "Otro material" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 4. WEIGHT / LINING / THICKNESS
      case 4:
        if (piece === "jeans") {
          return {
            stepNumber: 4,
            categoryTag: { en: "DENIM WEIGHT", es: "GROSOR Y PESO" },
            title: {
              en: "How light or heavy do you want the denim?",
              es: "¿Qué tan grueso o pesado quieres el tejido denim?",
            },
            options: [
              {
                id: "heavy_denim",
                iconName: "Shield",
                title: { en: "Heavy & Rigid Denim (14–15 oz)", es: "Grueso y rígido (14 a 15 oz)" },
                termId: "gsm",
              },
              {
                id: "mid_denim",
                iconName: "Layers",
                title: {
                  en: "Standard All-Year Denim (12–13 oz)",
                  es: "Estándar para todo el año (12 a 13 oz)",
                },
                termId: "gsm",
              },
              {
                id: "light_denim",
                iconName: "Feather",
                title: {
                  en: "Light Summer Denim (<11 oz)",
                  es: "Ligero y fresco de verano (<11 oz)",
                },
                termId: "gsm",
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        if (piece === "jacket") {
          return {
            stepNumber: 4,
            categoryTag: { en: "INTERIOR LINING", es: "FORRO INTERIOR" },
            title: {
              en: "Do you want any lining inside the jacket?",
              es: "¿Quieres que tenga forro interior?",
            },
            options: [
              {
                id: "unlined",
                iconName: "Feather",
                title: { en: "Unlined (Clean & lightweight)", es: "Sin forro (ligera y fresca)" },
              },
              {
                id: "satin_lining",
                iconName: "Layers",
                title: { en: "Smooth satin lining", es: "Forro liso y suave de satén" },
                termId: "satin",
              },
              {
                id: "quilted_warm",
                iconName: "Sun",
                title: { en: "Quilted thermal lining", es: "Forro acolchado abrigado" },
              },
              {
                id: "sherpa_fleece",
                iconName: "Flame",
                title: { en: "Warm Sherpa / Fleece", es: "Forro de borreguillo suave" },
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        // General thickness for shirts/sweatshirts/pants
        return {
          stepNumber: 4,
          categoryTag: { en: "WEIGHT & FEEL", es: "GROSOR DEL TEJIDO" },
          title: {
            en: "How light or heavy do you want the fabric?",
            es: "¿Qué tan ligero o grueso quieres el tejido?",
          },
          options: [
            {
              id: "lightweight",
              iconName: "Feather",
              title: { en: "Light & breathable", es: "Ligero y fresco" },
            },
            {
              id: "midweight",
              iconName: "Shirt",
              title: { en: "Standard for all seasons", es: "Normal para todo el año" },
            },
            {
              id: "heavyweight",
              iconName: "Layers",
              title: { en: "Heavy & structured", es: "Grueso con cuerpo" },
              termId: "gsm",
            },
            {
              id: "ultra_heavy",
              iconName: "Shield",
              title: { en: "Very heavy & dense", es: "Muy grueso y pesado" },
              termId: "gsm",
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 5. COLLAR / WAIST / WASH
      case 5:
        if (piece === "jeans") {
          return {
            stepNumber: 5,
            categoryTag: { en: "WASH & COLOR", es: "LAVADO Y COLOR" },
            title: {
              en: "What wash or finish do you want on your jeans?",
              es: "¿Qué tipo de lavado o color quieres en el vaquero?",
            },
            options: [
              {
                id: "vintage_wash",
                iconName: "Sun",
                title: { en: "Vintage Faded Wash", es: "Lavado vintage desgastado" },
                termId: "vintage_wash",
              },
              {
                id: "raw_dark",
                iconName: "Layers",
                title: { en: "Raw Dark Denim (Unwashed)", es: "Azul oscuro crudo sin desgastes" },
                termId: "selvedge",
              },
              {
                id: "light_blue",
                iconName: "Feather",
                title: { en: "Light Bleached Blue", es: "Azul claro lavado" },
              },
              {
                id: "black_stonewash",
                iconName: "Shield",
                title: { en: "Black Stonewash", es: "Negro lavado a la piedra" },
              },
              {
                id: "solid_clean",
                iconName: "Sparkles",
                title: { en: "Solid Clean Color", es: "Color limpio sin marcas" },
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        if (piece === "tshirt") {
          return {
            stepNumber: 5,
            categoryTag: { en: "COLLAR & NECK", es: "TIPO DE CUELLO" },
            title: {
              en: "What kind of collar do you prefer?",
              es: "¿Qué tipo de cuello te gustaría?",
            },
            options: [
              {
                id: "crew_classic",
                iconName: "Shirt",
                title: { en: "Classic round crewneck", es: "Cuello redondo clásico" },
              },
              {
                id: "crew_thick_rib",
                iconName: "Layers",
                title: {
                  en: "Thick snug high collar (Heavy rib)",
                  es: "Cuello redondo cerrado y grueso",
                },
              },
              { id: "v_neck", iconName: "Scissors", title: { en: "V-Neck", es: "Cuello en V" } },
              {
                id: "open_raw",
                iconName: "Feather",
                title: { en: "Relaxed open neck", es: "Cuello abierto y relajado" },
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        if (piece === "jacket") {
          return {
            stepNumber: 5,
            categoryTag: { en: "FRONT CLOSURE", es: "TIPO DE CIERRE" },
            title: {
              en: "What type of front closure do you prefer?",
              es: "¿Qué tipo de cierre frontal prefieres?",
            },
            options: [
              {
                id: "heavy_zipper",
                iconName: "Shield",
                title: { en: "Heavy Metal Zipper", es: "Cremallera metálica resistente" },
                termId: "herrajes",
              },
              {
                id: "classic_buttons",
                iconName: "Coins",
                title: { en: "Classic Buttons", es: "Botones clásicos" },
              },
              {
                id: "snap_buttons",
                iconName: "Layers",
                title: { en: "Metal Snap Buttons", es: "Botones automáticos de presión" },
                termId: "herrajes",
              },
              {
                id: "hidden_minimal",
                iconName: "Feather",
                title: { en: "Hidden clean closure", es: "Cierre oculto minimalista" },
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        // Default proportion question
        return {
          stepNumber: 5,
          categoryTag: { en: "STRUCTURE & CUT", es: "PROPORCIONES" },
          title: {
            en: "How do you imagine the shape and proportion?",
            es: "¿Qué proporciones buscas?",
          },
          options: [
            {
              id: "straight_clean",
              iconName: "Maximize2",
              title: { en: "Clean straight silhouette", es: "Corte recto y limpio" },
            },
            {
              id: "boxy_cropped",
              iconName: "Box",
              title: { en: "Boxy and slightly cropped", es: "Corte ancho y moderno" },
            },
            {
              id: "tailored_snug",
              iconName: "Scissors",
              title: { en: "Tailored to body", es: "Entallado al cuerpo" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 6. DETAILS / POCKETS / GRAPHICS
      case 6:
        if (piece === "jeans") {
          return {
            stepNumber: 6,
            categoryTag: { en: "POCKETS & HARDWARE", es: "BOLSILLOS Y DETALLES" },
            title: {
              en: "What pocket style and metal details do you want?",
              es: "¿Qué estilo de bolsillos y remaches prefieres?",
            },
            options: [
              {
                id: "five_pocket_rivets",
                iconName: "Shield",
                title: {
                  en: "Classic 5-pocket with copper rivets",
                  es: "Clásico 5 bolsillos con remaches",
                },
                termId: "remaches",
              },
              {
                id: "clean_no_rivets",
                iconName: "Feather",
                title: {
                  en: "Minimal clean pockets (No visible rivets)",
                  es: "Bolsillos limpios sin remaches",
                },
              },
              {
                id: "cargo_pockets",
                iconName: "Box",
                title: { en: "Utility side cargo pockets", es: "Bolsillos cargo laterales" },
              },
              {
                id: "custom_stitching",
                iconName: "Sparkles",
                title: {
                  en: "Custom back pocket embroidery",
                  es: "Bordado propio en bolsillos traseros",
                },
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        return {
          stepNumber: 6,
          categoryTag: { en: "DETAILS & GRAPHICS", es: "DETALLES Y ACABADOS" },
          title: {
            en: "Do you want any special detail or artwork?",
            es: "¿Quieres algún detalle o acabado especial?",
          },
          options: [
            {
              id: "print_graphics",
              iconName: "Sparkles",
              title: { en: "Printed graphics or screenprint", es: "Estampado o gráficos" },
            },
            {
              id: "embroidery",
              iconName: "Scissors",
              title: { en: "Raised embroidery", es: "Bordado en relieve" },
            },
            {
              id: "vintage_wash",
              iconName: "Sun",
              title: { en: "Faded vintage wash", es: "Lavado vintage desgastado" },
              termId: "vintage_wash",
            },
            {
              id: "custom_labels",
              iconName: "Box",
              title: { en: "Custom woven tags & labels", es: "Etiquetas personalizadas" },
            },
            {
              id: "minimal_clean",
              iconName: "Feather",
              title: {
                en: "Clean & minimal (No graphics)",
                es: "Limpio y minimalista (sin gráficos)",
              },
            },
            {
              id: "other_detail",
              iconName: "Sparkles",
              title: { en: "Another detail", es: "Otro detalle" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 7. LAUNCH / SELLING STRATEGY
      case 7:
        return {
          stepNumber: 7,
          categoryTag: { en: "SALES STRATEGY", es: "FORMA DE VENTA" },
          title: {
            en: "How do you want to start selling your product?",
            es: "¿Cómo quieres empezar a venderlo?",
          },
          options: [
            {
              id: "stock",
              iconName: "Truck",
              title: {
                en: "Have finished items ready to ship",
                es: "Tener piezas listas para enviar",
              },
            },
            {
              id: "preorder",
              iconName: "TrendingUp",
              title: { en: "Sell first, produce later", es: "Vender primero y fabricar después" },
              termId: "preorder",
            },
            {
              id: "hybrid",
              iconName: "Shuffle",
              title: { en: "A mix of samples & pre-order", es: "Una mezcla de ambas" },
              termId: "sample",
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 8. QUANTITY (Exact Options from Prompt)
      case 8:
        return {
          stepNumber: 8,
          categoryTag: { en: "INITIAL QUANTITY", es: "CANTIDAD INICIAL" },
          title: {
            en: "How many pieces do you want to make initially?",
            es: "¿Cuántas piezas quieres hacer al principio?",
          },
          termHelper: GLOSSARY_TERMS.moq,
          options: [
            { id: "qty_1_25", iconName: "Box", title: { en: "1 to 25 pieces", es: "1–25" } },
            { id: "qty_25_50", iconName: "Boxes", title: { en: "25 to 50 pieces", es: "25–50" } },
            {
              id: "qty_50_100",
              iconName: "PackageCheck",
              title: { en: "50 to 100 pieces", es: "50–100" },
            },
            {
              id: "qty_100_200",
              iconName: "Layers",
              title: { en: "100 to 200 pieces", es: "100–200" },
            },
            {
              id: "qty_200_plus",
              iconName: "Factory",
              title: { en: "More than 200 pieces", es: "Más de 200" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 9. MANUFACTURING HUB
      case 9:
        if (piece === "jeans") {
          return {
            stepNumber: 9,
            categoryTag: { en: "MANUFACTURING HUB", es: "LUGAR DE CONFECCIÓN" },
            title: {
              en: "Where would you like to manufacture your jeans?",
              es: "¿Dónde te gustaría fabricar tus vaqueros?",
            },
            options: [
              {
                id: "turkey",
                iconName: "Compass",
                title: {
                  en: "Turkey (Global leaders in denim & vintage washes)",
                  es: "Turquía (referente en denim y lavados)",
                },
              },
              {
                id: "portugal",
                iconName: "MapPin",
                title: {
                  en: "Portugal (European standard for quality)",
                  es: "Portugal (alta calidad europea)",
                },
              },
              {
                id: "spain_europe",
                iconName: "Crown",
                title: {
                  en: "Spain & Local Europe (Close distance & agility)",
                  es: "España y Europa de cercanía",
                },
              },
              {
                id: "pakistan_asia",
                iconName: "Factory",
                title: {
                  en: "Pakistan & Asia (Specialized denim at scale)",
                  es: "Pakistán y Asia (denim a gran escala)",
                },
              },
              {
                id: "other_hub",
                iconName: "Sparkles",
                title: { en: "Other location", es: "Otro país" },
                isCustomInput: true,
              },
              {
                id: "not_sure",
                iconName: "HelpCircle",
                title: { en: "I'm not sure", es: "No estoy seguro" },
                isNotSure: true,
              },
            ],
          };
        }
        return {
          stepNumber: 9,
          categoryTag: { en: "MANUFACTURING HUB", es: "LUGAR DE CONFECCIÓN" },
          title: {
            en: "Where would you like to manufacture your product?",
            es: "¿Dónde te gustaría fabricar tu producto?",
          },
          options: [
            {
              id: "portugal",
              iconName: "MapPin",
              title: {
                en: "Portugal (European standard for quality cotton)",
                es: "Portugal (referente en algodón de calidad)",
              },
            },
            {
              id: "turkey",
              iconName: "Compass",
              title: {
                en: "Turkey (Experts in heavy cottons & washes)",
                es: "Turquía (algodones gruesos y lavados)",
              },
            },
            {
              id: "spain_europe",
              iconName: "Crown",
              title: {
                en: "Spain & Local Europe (Close distance & agility)",
                es: "España y Europa de cercanía",
              },
            },
            {
              id: "asia_scale",
              iconName: "Factory",
              title: {
                en: "Asia (Large-scale efficiency & variety)",
                es: "Asia (escala, variedad y costes)",
              },
            },
            {
              id: "other_hub",
              iconName: "Sparkles",
              title: { en: "Other location", es: "Otro país" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };
    }
  }

  // =======================================================================
  // PATH B: CALZADO / FOOTWEAR
  // =======================================================================
  if (sector === "footwear") {
    switch (stepIndex) {
      // 1. PRODUCT SELECTION
      case 1:
        return {
          stepNumber: 1,
          categoryTag: { en: "PRODUCT", es: "PRODUCTO" },
          title: {
            en: "What type of footwear do you want to create?",
            es: "¿Qué tipo de calzado quieres crear?",
          },
          options: [
            {
              id: "sneakers",
              iconName: "Footprints",
              title: { en: "Sneakers / Casual shoes", es: "Sneakers" },
            },
            { id: "boots", iconName: "Shield", title: { en: "Boots & Ankle boots", es: "Botas" } },
            {
              id: "dress_shoes",
              iconName: "Sparkles",
              title: { en: "Dress shoes & Loafers", es: "Zapatos" },
            },
            { id: "sandals", iconName: "Sun", title: { en: "Sandals & Slides", es: "Sandalias" } },
            {
              id: "slippers_mules",
              iconName: "Feather",
              title: { en: "Mules & Slippers", es: "Zapatillas" },
            },
            {
              id: "other_shoes",
              iconName: "Sparkles",
              title: { en: "Other type", es: "Otro tipo" },
              isCustomInput: true,
            },
          ],
        };

      // 2. PURPOSE & USE
      case 2:
        return {
          stepNumber: 2,
          categoryTag: { en: "PURPOSE", es: "USO PRINCIPAL" },
          title: {
            en: "What do you want them to be used for most?",
            es: "¿Para qué quieres utilizarlos principalmente?",
          },
          options: [
            {
              id: "daily_lifestyle",
              iconName: "Footprints",
              title: { en: "Everyday lifestyle", es: "Todos los días (Lifestyle)" },
            },
            {
              id: "going_out",
              iconName: "Sparkles",
              title: { en: "Going out & casual style", es: "Salir y ocasiones especiales" },
            },
            {
              id: "sport_activity",
              iconName: "Flame",
              title: { en: "Sports & active movement", es: "Deporte y actividad física" },
            },
            {
              id: "work_formal",
              iconName: "Briefcase",
              title: { en: "Work & formal settings", es: "Trabajo y vestir" },
            },
            {
              id: "other_use",
              iconName: "Sparkles",
              title: { en: "Another use", es: "Otro uso" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 3. PRIORITY & FOCUS
      case 3:
        return {
          stepNumber: 3,
          categoryTag: { en: "PRIORITY", es: "PRIORIDAD" },
          title: {
            en: "What should be most important in the design?",
            es: "¿Qué quieres que sea más importante?",
          },
          options: [
            {
              id: "comfort",
              iconName: "Feather",
              title: { en: "Maximum all-day comfort", es: "Máxima comodidad" },
            },
            {
              id: "durability",
              iconName: "Shield",
              title: { en: "Durability & sturdiness", es: "Gran resistencia y durabilidad" },
            },
            {
              id: "lightness",
              iconName: "Sun",
              title: { en: "Lightweight feeling", es: "Ligereza" },
            },
            {
              id: "appearance",
              iconName: "Sparkles",
              title: { en: "Visual design & aesthetics", es: "Estilo y diseño visual" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 4. OUTER MATERIAL (Sneaker / Footwear Upper)
      case 4:
        return {
          stepNumber: 4,
          categoryTag: { en: "OUTER MATERIAL", es: "PARTE EXTERIOR" },
          title: {
            en: "What do you want on the outside of the shoe?",
            es: "¿Qué material te gustaría en la parte exterior?",
          },
          options: [
            {
              id: "genuine_leather",
              iconName: "Briefcase",
              title: { en: "Genuine Leather", es: "Piel auténtica" },
              termId: "piel",
            },
            {
              id: "suede_leather",
              iconName: "Sun",
              title: { en: "Suede / Soft Leather", es: "Piel vuelta / Suede" },
              termId: "suede",
            },
            {
              id: "canvas_cotton",
              iconName: "Shirt",
              title: { en: "Sturdy Canvas Cotton", es: "Tela de lona (Canvas)" },
              termId: "canvas",
            },
            {
              id: "technical_mesh",
              iconName: "Feather",
              title: { en: "Breathable Tech Mesh", es: "Malla técnica transpirable" },
              termId: "mesh",
            },
            {
              id: "vegan_leather",
              iconName: "Leaf",
              title: { en: "Vegan / Faux Leather", es: "Piel sintética o vegana" },
              termId: "piel_sintetica",
            },
            {
              id: "recycled_materials",
              iconName: "Layers",
              title: { en: "Recycled eco materials", es: "Materiales reciclados" },
            },
            {
              id: "other_shoe_mat",
              iconName: "Sparkles",
              title: { en: "Other material", es: "Otro material" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 5. SOLE TYPE
      case 5:
        return {
          stepNumber: 5,
          categoryTag: { en: "SOLE & BASE", es: "TIPO DE SUELA" },
          title: {
            en: "What kind of sole do you prefer?",
            es: "¿Qué tipo de suela prefieres?",
          },
          options: [
            {
              id: "classic_cupsole",
              iconName: "Maximize2",
              title: { en: "Classic flat rubber cupsole", es: "Suela clásica plana de goma" },
            },
            {
              id: "chunky_platform",
              iconName: "Boxes",
              title: { en: "Chunky modern platform", es: "Suela gruesa y moderna con volumen" },
            },
            {
              id: "eva_cushion",
              iconName: "Feather",
              title: { en: "Ultralight EVA foam cushion", es: "Suela ultraligera de espuma" },
            },
            {
              id: "outdoor_tread",
              iconName: "Shield",
              title: { en: "Outdoor rugged grip tread", es: "Suela de montaña con agarre" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 6. CLOSURE & LACES
      case 6:
        return {
          stepNumber: 6,
          categoryTag: { en: "CLOSURE", es: "TIPO DE CIERRE" },
          title: {
            en: "What type of closure would you like?",
            es: "¿Qué tipo de cierre prefieres?",
          },
          options: [
            {
              id: "classic_laces",
              iconName: "Scissors",
              title: { en: "Traditional flat cotton laces", es: "Cordones planos clásicos" },
            },
            {
              id: "slip_on",
              iconName: "Footprints",
              title: { en: "Slip-on (No laces)", es: "Cierre sin cordones (Slip-on)" },
            },
            {
              id: "fast_toggle",
              iconName: "Zap",
              title: {
                en: "Elastic speed-laces & toggle",
                es: "Cordones elásticos de ajuste rápido",
              },
            },
            {
              id: "buckle_zipper",
              iconName: "Shield",
              title: { en: "Metal zipper or buckle", es: "Cremallera o hebilla metálica" },
              termId: "herrajes",
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 7. LAUNCH STRATEGY
      case 7:
        return {
          stepNumber: 7,
          categoryTag: { en: "SALES STRATEGY", es: "FORMA DE VENTA" },
          title: {
            en: "How do you want to start selling your footwear?",
            es: "¿Cómo quieres empezar a venderlo?",
          },
          options: [
            {
              id: "stock",
              iconName: "Truck",
              title: {
                en: "Have finished pairs ready to ship",
                es: "Tener pares listos para enviar",
              },
            },
            {
              id: "preorder",
              iconName: "TrendingUp",
              title: { en: "Sell first, produce later", es: "Vender primero y fabricar después" },
              termId: "preorder",
            },
            {
              id: "hybrid",
              iconName: "Shuffle",
              title: { en: "A mix of samples & pre-order", es: "Una mezcla de ambas" },
              termId: "sample",
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 8. QUANTITY (PAIRS)
      case 8:
        return {
          stepNumber: 8,
          categoryTag: { en: "INITIAL BATCH", es: "CANTIDAD INICIAL" },
          title: {
            en: "How many pairs do you want to make initially?",
            es: "¿Cuántos pares quieres hacer al principio?",
          },
          termHelper: GLOSSARY_TERMS.moq,
          options: [
            { id: "shoes_1_25", iconName: "Box", title: { en: "1 to 25 pairs", es: "1–25" } },
            { id: "shoes_25_50", iconName: "Boxes", title: { en: "25 to 50 pairs", es: "25–50" } },
            {
              id: "shoes_50_100",
              iconName: "PackageCheck",
              title: { en: "50 to 100 pairs", es: "50–100" },
            },
            {
              id: "shoes_100_200",
              iconName: "Layers",
              title: { en: "100 to 200 pairs", es: "100–200" },
            },
            {
              id: "shoes_200_plus",
              iconName: "Factory",
              title: { en: "More than 200 pairs", es: "Más de 200" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 9. MANUFACTURING HUB
      case 9:
        return {
          stepNumber: 9,
          categoryTag: { en: "MANUFACTURING HUB", es: "LUGAR DE CONFECCIÓN" },
          title: {
            en: "Where would you like to craft your footwear?",
            es: "¿Dónde te gustaría fabricar tu calzado?",
          },
          options: [
            {
              id: "elche_spain",
              iconName: "MapPin",
              title: {
                en: "Elche / Spain (European footwear craft capital)",
                es: "Elche / España (cuna artesana del calzado)",
              },
            },
            {
              id: "portugal_shoes",
              iconName: "Compass",
              title: {
                en: "Portugal (Sneakers & leather craft mastery)",
                es: "Portugal (especialistas en sneakers y piel)",
              },
            },
            {
              id: "italy_shoes",
              iconName: "Crown",
              title: {
                en: "Italy (Luxury lasts & heritage shoe workshops)",
                es: "Italia (lujo, hormas clásicas y vestir)",
              },
            },
            {
              id: "asia_shoes",
              iconName: "Factory",
              title: {
                en: "Asia (Technical molds & scalable production)",
                es: "Asia (sneakers técnicos y moldes a escala)",
              },
            },
            {
              id: "other_shoe_hub",
              iconName: "Sparkles",
              title: { en: "Other location", es: "Otro país" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };
    }
  }

  // =======================================================================
  // PATH C: ACCESORIOS Y MARROQUINERÍA / LEATHER & BAGS
  // =======================================================================
  if (sector === "leather") {
    switch (stepIndex) {
      // 1. PRODUCT SELECTION
      case 1:
        return {
          stepNumber: 1,
          categoryTag: { en: "PRODUCT", es: "PRODUCTO" },
          title: {
            en: "What piece do you want to create?",
            es: "¿Qué pieza quieres crear?",
          },
          options: [
            { id: "bag", iconName: "Briefcase", title: { en: "Handbag / Bag", es: "Bolso" } },
            { id: "wallet", iconName: "Box", title: { en: "Wallet or cardholder", es: "Cartera" } },
            { id: "belt", iconName: "Layers", title: { en: "Belt", es: "Cinturón" } },
            { id: "backpack", iconName: "Shield", title: { en: "Backpack", es: "Mochila" } },
            {
              id: "pouch_case",
              iconName: "Sparkles",
              title: { en: "Coin purse or pouch", es: "Monedero" },
            },
            {
              id: "other_leather",
              iconName: "Scissors",
              title: { en: "Other item", es: "Otro tipo" },
              isCustomInput: true,
            },
          ],
        };

      // 2. BAG / ACCESSORY TYPE & SHAPE
      case 2:
        return {
          stepNumber: 2,
          categoryTag: { en: "STYLE & SHAPE", es: "TIPO Y FORMA" },
          title: {
            en: "What type of bag or style do you envision?",
            es: "¿Qué tipo de bolso o formato buscas?",
          },
          options: [
            {
              id: "tote_bag",
              iconName: "Briefcase",
              title: { en: "Tote Bag (Everyday roomy)", es: "Bolso Tote de diario" },
            },
            {
              id: "crossbody_bag",
              iconName: "Maximize2",
              title: { en: "Crossbody / Bandolera", es: "Bandolera cruzada" },
            },
            {
              id: "shoulder_bag",
              iconName: "Layers",
              title: { en: "Shoulder Bag (Baguette)", es: "Bolso de hombro" },
            },
            {
              id: "hand_clutch",
              iconName: "Feather",
              title: { en: "Handheld Clutch / Mini", es: "Bolso de mano o fiesta" },
            },
            {
              id: "other_bag_type",
              iconName: "Sparkles",
              title: { en: "Other style", es: "Otro formato" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 3. SIZE & CAPACITY
      case 3:
        return {
          stepNumber: 3,
          categoryTag: { en: "CAPACITY", es: "CAPACIDAD" },
          title: {
            en: "What should it be able to carry comfortably?",
            es: "¿Qué quieres que pueda llevar?",
          },
          options: [
            {
              id: "essentials_only",
              iconName: "Feather",
              title: {
                en: "Just the essentials (Phone & keys)",
                es: "Solo lo esencial (móvil y llaves)",
              },
            },
            {
              id: "daily_objects",
              iconName: "Box",
              title: {
                en: "Phone, wallet and daily items",
                es: "Móvil, cartera y cosas de diario",
              },
            },
            {
              id: "spacious_many",
              iconName: "Boxes",
              title: {
                en: "Roomy size (Laptop or tablet)",
                es: "Espacioso (cabe portátil o tablet)",
              },
            },
            {
              id: "other_capacity",
              iconName: "Sparkles",
              title: { en: "Something specific", es: "Algo específico" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 4. MATERIAL SYSTEM (BAGS & ACCESSORIES)
      case 4:
        return {
          stepNumber: 4,
          categoryTag: { en: "MATERIAL", es: "MATERIAL" },
          title: {
            en: "What material would you like to use?",
            es: "¿Qué material te gustaría usar?",
          },
          options: [
            {
              id: "genuine_leather",
              iconName: "Briefcase",
              title: { en: "Genuine Leather", es: "Piel natural auténtica" },
              termId: "piel",
            },
            {
              id: "veg_tanned_leather",
              iconName: "Crown",
              title: { en: "Vegetable-Tanned Leather", es: "Cuero curtición vegetal" },
              termId: "cuero_vegetal",
            },
            {
              id: "suede",
              iconName: "Sun",
              title: { en: "Suede / Soft leather", es: "Piel vuelta / Suede" },
              termId: "suede",
            },
            {
              id: "nylon",
              iconName: "Shield",
              title: { en: "Technical Waterproof Nylon", es: "Nylon impermeable" },
              termId: "nylon",
            },
            {
              id: "heavy_canvas",
              iconName: "Layers",
              title: { en: "Heavy-Duty Canvas", es: "Lona resistente (Canvas)" },
              termId: "canvas",
            },
            {
              id: "cotton",
              iconName: "Shirt",
              title: { en: "Cotton Fabric", es: "Algodón" },
              termId: "algodon",
            },
            {
              id: "vegan_leather",
              iconName: "Leaf",
              title: { en: "Vegan / Faux Leather", es: "Piel sintética o vegana" },
              termId: "piel_sintetica",
            },
            {
              id: "recycled_materials",
              iconName: "Boxes",
              title: { en: "Recycled Eco Fabric", es: "Materiales reciclados" },
            },
            {
              id: "other_bag_material",
              iconName: "Sparkles",
              title: { en: "Other material", es: "Otro material" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 5. STRUCTURE & FIRMNESS
      case 5:
        return {
          stepNumber: 5,
          categoryTag: { en: "STRUCTURE", es: "NIVEL DE FIRMEZA" },
          title: {
            en: "How firm or soft do you want it to feel?",
            es: "¿Qué nivel de firmeza quieres que tenga?",
          },
          options: [
            {
              id: "firm_rigid",
              iconName: "Shield",
              title: {
                en: "Structured & rigid (Holds fixed shape)",
                es: "Rígido (mantiene su forma fija)",
              },
            },
            {
              id: "semi_structured",
              iconName: "Layers",
              title: { en: "Semi-structured & balanced", es: "Semirrígido con cuerpo" },
            },
            {
              id: "soft_slouchy",
              iconName: "Feather",
              title: { en: "Soft & supple with natural slouch", es: "Suave y flexible con caída" },
            },
            {
              id: "packable_light",
              iconName: "Box",
              title: { en: "Foldable & ultra-light", es: "Plegable y muy ligero" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 6. HARDWARE & CLOSURES
      case 6:
        return {
          stepNumber: 6,
          categoryTag: { en: "HARDWARE & CLOSURE", es: "HERRAJES Y CIERRES" },
          title: {
            en: "Do you want metal hardware or special closures?",
            es: "¿Quieres añadir piezas metálicas o cierres?",
          },
          options: [
            {
              id: "metal_hardware",
              iconName: "Shield",
              title: {
                en: "Solid brass or silver hardware",
                es: "Piezas metálicas en latón o plata",
              },
              termId: "herrajes",
            },
            {
              id: "magnetic_closure",
              iconName: "Zap",
              title: { en: "Hidden magnetic closures", es: "Cierres magnéticos ocultos" },
            },
            {
              id: "zipper_closure",
              iconName: "Box",
              title: { en: "Top zipper closure", es: "Cremallera superior de metal" },
            },
            {
              id: "minimal_no_metal",
              iconName: "Feather",
              title: {
                en: "Clean design with no visible metal",
                es: "Diseño limpio sin metales a la vista",
              },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 7. LAUNCH STRATEGY
      case 7:
        return {
          stepNumber: 7,
          categoryTag: { en: "SALES STRATEGY", es: "FORMA DE VENTA" },
          title: {
            en: "How do you want to start selling your pieces?",
            es: "¿Cómo quieres empezar a venderlo?",
          },
          options: [
            {
              id: "stock",
              iconName: "Truck",
              title: { en: "Have pieces ready to ship", es: "Tener piezas listas para enviar" },
            },
            {
              id: "preorder",
              iconName: "TrendingUp",
              title: { en: "Sell first, produce later", es: "Vender primero y fabricar después" },
              termId: "preorder",
            },
            {
              id: "hybrid",
              iconName: "Shuffle",
              title: { en: "A mix of samples & pre-order", es: "Una mezcla de ambas" },
              termId: "sample",
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 8. QUANTITY
      case 8:
        return {
          stepNumber: 8,
          categoryTag: { en: "INITIAL BATCH", es: "CANTIDAD INICIAL" },
          title: {
            en: "How many pieces do you want to make initially?",
            es: "¿Cuántas piezas quieres hacer al principio?",
          },
          termHelper: GLOSSARY_TERMS.moq,
          options: [
            { id: "bag_1_25", iconName: "Box", title: { en: "1 to 25 pieces", es: "1–25" } },
            { id: "bag_25_50", iconName: "Boxes", title: { en: "25 to 50 pieces", es: "25–50" } },
            {
              id: "bag_50_100",
              iconName: "PackageCheck",
              title: { en: "50 to 100 pieces", es: "50–100" },
            },
            {
              id: "bag_100_200",
              iconName: "Layers",
              title: { en: "100 to 200 pieces", es: "100–200" },
            },
            {
              id: "bag_200_plus",
              iconName: "Factory",
              title: { en: "More than 200 pieces", es: "Más de 200" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 9. MANUFACTURING HUB
      case 9:
        return {
          stepNumber: 9,
          categoryTag: { en: "MANUFACTURING HUB", es: "LUGAR DE CONFECCIÓN" },
          title: {
            en: "Where would you like to craft your goods?",
            es: "¿Dónde te gustaría fabricar tus piezas?",
          },
          options: [
            {
              id: "ubrique_spain",
              iconName: "Crown",
              title: {
                en: "Ubrique / Spain (World luxury leathercraft capital)",
                es: "Ubrique / España (cuna mundial del cuero de lujo)",
              },
            },
            {
              id: "portugal_leather",
              iconName: "Compass",
              title: {
                en: "Portugal (Agile modern leather goods)",
                es: "Portugal (talleres ágiles y modernos)",
              },
            },
            {
              id: "florence_italy",
              iconName: "MapPin",
              title: {
                en: "Florence / Italy (Heritage luxury leathercraft)",
                es: "Florencia / Italia (marroquinería clásica y lujo)",
              },
            },
            {
              id: "asia_leather",
              iconName: "Factory",
              title: {
                en: "Asia (Technical bags, custom hardware & scale)",
                es: "Asia (producción a escala y herrajes)",
              },
            },
            {
              id: "other_leather_hub",
              iconName: "Sparkles",
              title: { en: "Other location", es: "Otro país" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };
    }
  }

  // =======================================================================
  // PATH D: JOYERÍA / JEWELRY & METALS
  // =======================================================================
  if (sector === "jewelry") {
    switch (stepIndex) {
      // 1. PRODUCT SELECTION
      case 1:
        return {
          stepNumber: 1,
          categoryTag: { en: "PRODUCT", es: "PRODUCTO" },
          title: {
            en: "What piece do you want to create?",
            es: "¿Qué pieza quieres crear?",
          },
          options: [
            { id: "ring", iconName: "Gem", title: { en: "Ring", es: "Anillo" } },
            {
              id: "necklace",
              iconName: "Sparkles",
              title: { en: "Necklace or Pendant", es: "Collar" },
            },
            {
              id: "bracelet",
              iconName: "Layers",
              title: { en: "Bracelet or Bangle", es: "Pulsera" },
            },
            { id: "earrings", iconName: "Sun", title: { en: "Earrings", es: "Pendientes" } },
            {
              id: "brooch_body",
              iconName: "Crown",
              title: { en: "Brooch or Body jewelry", es: "Broche" },
            },
            {
              id: "other_jewel",
              iconName: "Scissors",
              title: { en: "Other piece", es: "Otra pieza" },
              isCustomInput: true,
            },
          ],
        };

      // 2. BASE METAL (Product-First Material System for Jewelry)
      case 2:
        return {
          stepNumber: 2,
          categoryTag: { en: "BASE METAL", es: "METAL BASE" },
          title: {
            en: "What metal would you like as the base?",
            es: "¿Qué metal te gustaría como base?",
          },
          options: [
            {
              id: "gold_solid",
              iconName: "Crown",
              title: { en: "Solid Gold (18k / 14k)", es: "Oro macizo" },
              termId: "oro_macizo",
            },
            {
              id: "silver_925",
              iconName: "Gem",
              title: { en: "925 Sterling Silver", es: "Plata de ley 925" },
              termId: "plata_925",
            },
            {
              id: "surgical_steel",
              iconName: "Shield",
              title: { en: "Surgical Stainless Steel", es: "Acero quirúrgico" },
              termId: "acero",
            },
            {
              id: "platinum",
              iconName: "Sun",
              title: { en: "Platinum", es: "Platino" },
              termId: "platino",
            },
            {
              id: "gold_vermeil",
              iconName: "Sparkles",
              title: { en: "Gold Vermeil", es: "Gold Vermeil (plata bañada en oro)" },
              termId: "vermeil",
            },
            {
              id: "plated_brass",
              iconName: "Coins",
              title: { en: "Brass", es: "Latón" },
              termId: "laton",
            },
            {
              id: "other_metal",
              iconName: "Sparkles",
              title: { en: "Other metal", es: "Otro metal" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 3. FINISH & SURFACE
      case 3:
        return {
          stepNumber: 3,
          categoryTag: { en: "SURFACE FINISH", es: "ACABADO SUPERFICIAL" },
          title: {
            en: "What surface finish do you prefer?",
            es: "¿Qué acabado superficial prefieres?",
          },
          options: [
            {
              id: "mirror_polish",
              iconName: "Sparkles",
              title: { en: "High-shine mirror polish", es: "Pulido brillante tipo espejo" },
            },
            {
              id: "matte_brushed",
              iconName: "Layers",
              title: { en: "Matte or satin brushed", es: "Mate o cepillado satinado" },
            },
            {
              id: "hammered_texture",
              iconName: "Shield",
              title: { en: "Hand-hammered organic texture", es: "Textura martilleada a mano" },
            },
            {
              id: "vintage_oxidized",
              iconName: "Sun",
              title: { en: "Vintage oxidized / Antique", es: "Envejecido / Vintage oxidado" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 4. STONES & DETAILS
      case 4:
        return {
          stepNumber: 4,
          categoryTag: { en: "STONES & DETAILS", es: "PIEDRAS Y DETALLES" },
          title: {
            en: "Do you want to add stones or gemstones?",
            es: "¿Quieres añadir alguna piedra o detalle?",
          },
          options: [
            {
              id: "no_stones",
              iconName: "Shield",
              title: {
                en: "No stones (Pure sculpted metal)",
                es: "Sin piedras (metal puro esculpido)",
              },
            },
            {
              id: "cubic_zirconia",
              iconName: "Gem",
              title: { en: "Brilliant Cubic Zirconia", es: "Circonitas brillantes" },
              termId: "circonitas",
            },
            {
              id: "natural_gems",
              iconName: "Sparkles",
              title: { en: "Natural gemstones & diamonds", es: "Piedras naturales o diamantes" },
              termId: "diamantes_gemas",
            },
            {
              id: "baroque_pearls",
              iconName: "Sun",
              title: { en: "Organic Baroque Pearls", es: "Perlas barrocas" },
            },
            {
              id: "colored_enamel",
              iconName: "Layers",
              title: { en: "Colored artisan enamel", es: "Esmalte de color artesanal" },
            },
            {
              id: "other_stone",
              iconName: "Sparkles",
              title: { en: "Other detail", es: "Otro detalle" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 5. CASTING & CRAFT METHOD
      case 5:
        return {
          stepNumber: 5,
          categoryTag: { en: "CRAFT METHOD", es: "MÉTODO DE FABRICACIÓN" },
          title: {
            en: "How would you like the piece to be made?",
            es: "¿Cómo te gustaría que se fabrique?",
          },
          options: [
            {
              id: "lost_wax_casting",
              iconName: "Crown",
              title: {
                en: "Traditional Lost-Wax Casting",
                es: "Microfusión tradicional a la cera perdida",
              },
              termId: "cera_perdida",
            },
            {
              id: "digital_3d_casting",
              iconName: "Cpu",
              title: {
                en: "3D CAD Modeling & Digital Casting",
                es: "Modelado 3D y fundición moderna",
              },
            },
            {
              id: "bench_handmade",
              iconName: "Scissors",
              title: {
                en: "Handmade at the jeweler's bench",
                es: "Trabajo manual en banco de orfebre",
              },
            },
            {
              id: "laser_stamped",
              iconName: "Layers",
              title: { en: "Precision laser cut & stamped", es: "Corte láser y estampado" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 6. LAUNCH FORMAT
      case 6:
        return {
          stepNumber: 6,
          categoryTag: { en: "LAUNCH FORMAT", es: "FORMATO DE LANZAMIENTO" },
          title: {
            en: "How do you want to present your jewelry line?",
            es: "¿Cómo quieres presentar tu joya?",
          },
          options: [
            {
              id: "capsule_matching",
              iconName: "Sparkles",
              title: {
                en: "Capsule of 3 to 5 matching pieces",
                es: "Colección cápsula (3 a 5 piezas)",
              },
              termId: "capsule",
            },
            {
              id: "hero_solitary",
              iconName: "Gem",
              title: { en: "Single iconic statement piece", es: "Pieza solitaria icónica" },
            },
            {
              id: "limited_numbered",
              iconName: "Crown",
              title: { en: "Numbered limited edition", es: "Edición limitada numerada" },
            },
            {
              id: "custom_bespoke",
              iconName: "Scissors",
              title: {
                en: "Custom made-to-order commissions",
                es: "Joyas por encargo personalizado",
              },
              termId: "bespoke",
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 7. ORDER MANAGEMENT
      case 7:
        return {
          stepNumber: 7,
          categoryTag: { en: "SALES MODEL", es: "GESTIÓN DE PEDIDOS" },
          title: {
            en: "How do you want to manage customer orders?",
            es: "¿Cómo quieres gestionar los pedidos?",
          },
          options: [
            {
              id: "preorder",
              iconName: "TrendingUp",
              title: {
                en: "Cast and set on-demand (Pre-order)",
                es: "Fabricar bajo pedido (Pre-order)",
              },
              termId: "preorder",
            },
            {
              id: "stock",
              iconName: "Truck",
              title: {
                en: "Have finished pieces ready to ship",
                es: "Tener piezas listas para enviar",
              },
            },
            {
              id: "hybrid",
              iconName: "Shuffle",
              title: {
                en: "Showroom samples + on-demand orders",
                es: "Muestras de exposición + pedidos",
              },
              termId: "sample",
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 8. QUANTITY
      case 8:
        return {
          stepNumber: 8,
          categoryTag: { en: "INITIAL BATCH", es: "CANTIDAD INICIAL" },
          title: {
            en: "How many pieces do you want to make initially?",
            es: "¿Cuántas piezas quieres hacer al principio?",
          },
          termHelper: GLOSSARY_TERMS.moq,
          options: [
            { id: "jewel_1_25", iconName: "Box", title: { en: "1 to 25 pieces", es: "1–25" } },
            { id: "jewel_25_50", iconName: "Boxes", title: { en: "25 to 50 pieces", es: "25–50" } },
            {
              id: "jewel_50_100",
              iconName: "PackageCheck",
              title: { en: "50 to 100 pieces", es: "50–100" },
            },
            {
              id: "jewel_100_200",
              iconName: "Layers",
              title: { en: "100 to 200 pieces", es: "100–200" },
            },
            {
              id: "jewel_200_plus",
              iconName: "Factory",
              title: { en: "More than 200 pieces", es: "Más de 200" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 9. JEWELRY HUB
      case 9:
        return {
          stepNumber: 9,
          categoryTag: { en: "JEWELRY HUB", es: "LUGAR DE FABRICACIÓN" },
          title: {
            en: "Where would you like to craft your jewelry?",
            es: "¿Dónde te gustaría fabricar tu joyería?",
          },
          options: [
            {
              id: "spain_cordoba",
              iconName: "MapPin",
              title: {
                en: "Córdoba & Valencia / Spain (Silversmith heritage)",
                es: "Córdoba y Valencia / España (tradición orfebre)",
              },
            },
            {
              id: "italy_vicenza",
              iconName: "Crown",
              title: {
                en: "Vicenza & Arezzo / Italy (European fine jewelry capital)",
                es: "Vicenza y Arezzo / Italia (capital europea de joyería)",
              },
            },
            {
              id: "portugal_porto",
              iconName: "Compass",
              title: {
                en: "Porto / Portugal (Filigree & silver workshops)",
                es: "Portugal / Oporto (filigrana y talleres de plata)",
              },
            },
            {
              id: "thailand_asia",
              iconName: "Factory",
              title: {
                en: "Thailand & Asia (World leaders in silver casting & gems)",
                es: "Asia y Tailandia (especialistas en plata y gemas)",
              },
            },
            {
              id: "other_jewel_hub",
              iconName: "Sparkles",
              title: { en: "Other location", es: "Otro país" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };
    }
  }

  // =======================================================================
  // PATH E: ALTA COSTURA / HAUTE COUTURE
  // =======================================================================
  if (sector === "couture") {
    switch (stepIndex) {
      // 1. PRODUCT SELECTION
      case 1:
        return {
          stepNumber: 1,
          categoryTag: { en: "ATELIER CREATION", es: "PIEZA DE ATELIER" },
          title: {
            en: "What piece do you want to create?",
            es: "¿Qué quieres crear?",
          },
          options: [
            { id: "evening_gown", iconName: "Crown", title: { en: "Dress", es: "Vestido" } },
            {
              id: "bespoke_suit",
              iconName: "Sparkles",
              title: { en: "Tailored Suit", es: "Traje" },
            },
            { id: "corset", iconName: "Shield", title: { en: "Corset", es: "Corsé" } },
            { id: "cape_coat", iconName: "Layers", title: { en: "Cape or Coat", es: "Capa" } },
            {
              id: "two_piece_set",
              iconName: "Boxes",
              title: { en: "Two-Piece Set", es: "Conjunto" },
            },
            {
              id: "other_couture",
              iconName: "Scissors",
              title: { en: "Other piece", es: "Otra pieza" },
              isCustomInput: true,
            },
          ],
        };

      // 2. SPECIAL TOUCH / STATEMENT
      case 2:
        return {
          stepNumber: 2,
          categoryTag: { en: "STATEMENT", es: "ELEMENTO ESPECIAL" },
          title: {
            en: "What do you want to make the piece truly special?",
            es: "¿Qué quieres que haga especial a la pieza?",
          },
          options: [
            {
              id: "dramatic_volume",
              iconName: "Maximize2",
              title: { en: "Dramatic volume & shape", es: "Mucho volumen y silueta" },
            },
            {
              id: "embroidery_beads",
              iconName: "Gem",
              title: { en: "Hand embroidery & beading", es: "Bordados y pedrería a mano" },
            },
            {
              id: "handmade_details",
              iconName: "Scissors",
              title: { en: "Artisanal handcrafting", es: "Detalles hechos a mano" },
            },
            {
              id: "fabric_flow",
              iconName: "Feather",
              title: { en: "Rich drape & fabric softness", es: "La caída y suavidad del tejido" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 3. NOBLE FABRICS
      case 3:
        return {
          stepNumber: 3,
          categoryTag: { en: "NOBLE FABRICS", es: "TEJIDO NOBLE" },
          title: {
            en: "What noble fabric do you envision?",
            es: "¿Qué tejido noble imaginas?",
          },
          options: [
            {
              id: "natural_silk",
              iconName: "Feather",
              title: { en: "100% Natural Silk", es: "Seda 100% natural" },
              termId: "seda",
            },
            {
              id: "velvet",
              iconName: "Crown",
              title: { en: "Rich Velvet", es: "Terciopelo noble" },
              termId: "terciopelo",
            },
            {
              id: "cashmere_wool",
              iconName: "Sun",
              title: { en: "Virgin Wool or Cashmere", es: "Cashmere o lana virgen" },
              termId: "lana",
            },
            {
              id: "organza_tulle",
              iconName: "Sparkles",
              title: { en: "Light Organza or Tulle", es: "Organza o tul ligero" },
            },
            {
              id: "brocade",
              iconName: "Layers",
              title: { en: "Textured Brocade / Jacquard", es: "Brocado con relieve" },
            },
            {
              id: "other_noble_fabric",
              iconName: "Scissors",
              title: { en: "Other noble fabric", es: "Otro tejido" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 4. INTERNAL STRUCTURE
      case 4:
        return {
          stepNumber: 4,
          categoryTag: { en: "STRUCTURE", es: "ESTRUCTURA INTERIOR" },
          title: {
            en: "Do you want internal structure inside the garment?",
            es: "¿Quieres que tenga estructura interior?",
          },
          options: [
            {
              id: "boning_corset",
              iconName: "Shield",
              title: {
                en: "Yes, internal boning & sculpting",
                es: "Sí, corsetería y ballenas internas",
              },
              termId: "ballenas",
            },
            {
              id: "interfacing_firm",
              iconName: "Layers",
              title: {
                en: "Yes, canvas interfacing for firmness",
                es: "Sí, entretelas para dar firmeza",
              },
            },
            {
              id: "natural_flow",
              iconName: "Feather",
              title: { en: "No, soft and natural fluid drape", es: "No, caída suave y natural" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 5. HAND CRAFTSMANSHIP
      case 5:
        return {
          stepNumber: 5,
          categoryTag: { en: "CRAFTSMANSHIP", es: "TRABAJO A MANO" },
          title: {
            en: "Do you want hand-crafted artisan work?",
            es: "¿Quieres que tenga trabajo hecho a mano?",
          },
          options: [
            {
              id: "hand_embroidery",
              iconName: "Gem",
              title: { en: "Yes, hand embroidery & beading", es: "Sí, bordado y pedrería a mano" },
            },
            {
              id: "moulage_draping",
              iconName: "Crown",
              title: { en: "Yes, sculpted draping on mannequin", es: "Sí, drapeado sobre maniquí" },
            },
            {
              id: "invisible_hand_stitching",
              iconName: "Scissors",
              title: {
                en: "Yes, invisible hand-stitched seams",
                es: "Sí, costuras y acabados a mano invisibles",
              },
            },
            {
              id: "essential_only",
              iconName: "Feather",
              title: { en: "Only essential finishing", es: "Solo lo esencial" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 6. PRESENTATION & COLLECTION FORMAT
      case 6:
        return {
          stepNumber: 6,
          categoryTag: { en: "COLLECTION FORMAT", es: "FORMATO" },
          title: {
            en: "How will you present your atelier creation?",
            es: "¿Cómo presentarás tu creación?",
          },
          options: [
            {
              id: "bespoke_commission",
              iconName: "Crown",
              title: {
                en: "Made-to-Order Custom Commissions",
                es: "Por encargo exclusivo a medida",
              },
              termId: "bespoke",
            },
            {
              id: "capsule_collection",
              iconName: "Sparkles",
              title: { en: "Small Capsule (3 to 5 pieces)", es: "Colección cápsula muy pequeña" },
              termId: "capsule",
            },
            {
              id: "sample_showroom",
              iconName: "Box",
              title: {
                en: "Single Prototype for Runway or Showroom",
                es: "Muestra única para showroom o pasarela",
              },
              termId: "sample",
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 7. ORDER FULFILLMENT
      case 7:
        return {
          stepNumber: 7,
          categoryTag: { en: "ORDER FULFILLMENT", es: "GESTIÓN DE ENCARGOS" },
          title: {
            en: "How do you want to handle client orders?",
            es: "¿Cómo quieres confeccionar las piezas?",
          },
          options: [
            {
              id: "on_demand",
              iconName: "Crown",
              title: {
                en: "100% on-demand to client measurements",
                es: "100% bajo encargo a la medida del cliente",
              },
              termId: "bespoke",
            },
            {
              id: "limited_numbered",
              iconName: "Boxes",
              title: {
                en: "Very limited numbered pre-made pieces",
                es: "Serie muy limitada ya confeccionada",
              },
            },
            {
              id: "prototype_orders",
              iconName: "Shuffle",
              title: {
                en: "Initial sample + custom commissions",
                es: "Prototipo inicial + encargos",
              },
              termId: "sample",
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 8. QUANTITY
      case 8:
        return {
          stepNumber: 8,
          categoryTag: { en: "ATELIER VOLUME", es: "NÚMERO DE PIEZAS" },
          title: {
            en: "How many pieces in your first run?",
            es: "¿Cuántas piezas quieres realizar al principio?",
          },
          options: [
            {
              id: "couture_1_25",
              iconName: "Crown",
              title: { en: "1 to 25 exclusive pieces", es: "1–25" },
            },
            {
              id: "couture_25_50",
              iconName: "Boxes",
              title: { en: "25 to 50 pieces", es: "25–50" },
            },
            {
              id: "couture_50_100",
              iconName: "PackageCheck",
              title: { en: "50 to 100 pieces", es: "50–100" },
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };

      // 9. ATELIER LOCATION
      case 9:
        return {
          stepNumber: 9,
          categoryTag: { en: "ATELIER LOCATION", es: "TALLER ARTESANO" },
          title: {
            en: "Where will your atelier pieces be sewn?",
            es: "¿Dónde se confeccionará la pieza?",
          },
          options: [
            {
              id: "own_atelier",
              iconName: "Scissors",
              title: { en: "In an independent local atelier", es: "En taller propio o local" },
            },
            {
              id: "spain_france_atelier",
              iconName: "Crown",
              title: {
                en: "Artisan workshops in Spain or France",
                es: "En talleres artesanos de España o Francia",
              },
            },
            {
              id: "italy_sartoria",
              iconName: "Compass",
              title: {
                en: "Traditional bespoke sartorias in Italy",
                es: "En sastrerías tradicionales de Italia",
              },
            },
            {
              id: "other_atelier_hub",
              iconName: "Sparkles",
              title: { en: "Other location", es: "Otro país" },
              isCustomInput: true,
            },
            {
              id: "not_sure",
              iconName: "HelpCircle",
              title: { en: "I'm not sure", es: "No estoy seguro" },
              isNotSure: true,
            },
          ],
        };
    }
  }

  // Fallback safe return
  return SECTOR_QUESTION;
}
