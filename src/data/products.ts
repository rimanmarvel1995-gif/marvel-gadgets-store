export type Category =
  | "laptops"
  | "mice-keyboards"
  | "headsets"
  | "speakers"
  | "power-banks";
export type Connection = "wired" | "wireless";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  oldPrice?: number;
  image: string;
  stock: number;
  connection?: Connection;
  specs: Record<string, string>;
  description: string;
  deal?: boolean;
};

export type CategoryMeta = {
  id: Category;
  label: string;
  short: string;
  blurb: string;
};

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "laptops",
    label: "Laptops",
    short: "Laptops",
    blurb: "Thin ultrabooks and creator machines built for a full day of work.",
  },
  {
    id: "mice-keyboards",
    label: "Mice & Keyboards",
    short: "Mice & Keyboards",
    blurb: "Mechanical keyboards and low-latency mice for long sessions.",
  },
  {
    id: "headsets",
    label: "Headphones & Headsets",
    short: "Headsets",
    blurb: "Studio-tuned audio, boom microphones and wireless headsets.",
  },
  {
    id: "speakers",
    label: "Bluetooth Speakers",
    short: "Speakers",
    blurb: "Pocket sound and reinforced speakers that survive the road.",
  },
  {
    id: "power-banks",
    label: "Power Banks",
    short: "Power Banks",
    blurb: "Pocket fast charging for long days away from a socket.",
  },
];

export const BRANDS = [
  "Volt",
  "Nexa",
  "Pulsar",
  "Orbitek",
  "HP",
  "Dell",
  "Itel",
  "Oraimo",
  "Xiaomi",
];

export const PRODUCTS: Product[] = [
  {
    id: "volt-aero-14",
    name: "Volt Aero 14 Ultrabook",
    brand: "Volt",
    category: "laptops",
    price: 1950000,
    oldPrice: 2250000,
    image:
      "https://images.pexels.com/photos/6471/woman-hand-smartphone-desk.jpg?auto=compress&cs=tinysrgb&w=1600",
    stock: 12,
    deal: true,
    specs: {
      Processor: "Volt Core V7 12-core",
      Memory: "16 GB LPDDR5",
      Storage: "1 TB NVMe SSD",
      Display: '14.0" 2.8K 120 Hz OLED',
      Battery: "Up to 17 hours",
      Weight: "1.19 kg",
    },
    description:
      "The Aero 14 packs a 12-core processor and a 2.8K OLED panel into a 1.19 kg chassis. It stays silent through spreadsheets and renders, then runs a full working day on one charge.",
  },
  {
    id: "nexa-pro-16",
    name: "Nexa Pro 16 Creator",
    brand: "Nexa",
    category: "laptops",
    price: 2175000,
    image: "https://picsum.photos/id/0/1600/1000",
    stock: 8,
    specs: {
      Processor: "Nexa X9 14-core",
      Memory: "32 GB DDR5",
      Storage: "2 TB NVMe SSD",
      Display: '16" 3.2K 165 Hz mini-LED',
      Ports: "2× Thunderbolt, HDMI 2.1, SD",
      Weight: "2.10 kg",
    },
    description:
      "A 16-inch workstation for colour-critical timelines and heavy exports. The mini-LED panel holds 1,600 nits peak, and the vapour chamber keeps sustained clocks flat during long renders.",
  },
  {
    id: "orbitek-air-13",
    name: "Orbitek Air 13 Everyday",
    brand: "Orbitek",
    category: "laptops",
    price: 1350000,
    oldPrice: 1575000,
    image:
      "https://images.pexels.com/photos/326500/pexels-photo-326500.jpeg?auto=compress&cs=tinysrgb&w=1600",
    stock: 3,
    deal: true,
    specs: {
      Processor: "Orbitek O5 8-core",
      Memory: "8 GB LPDDR5",
      Storage: "512 GB NVMe SSD",
      Display: '13.3" FHD IPS',
      Battery: "Up to 14 hours",
      Weight: "1.28 kg",
    },
    description:
      "A quiet, fanless-feeling 13-inch for classes, docs and video calls. The keyboard is spill resistant and the hinge opens flat for group work on the go.",
  },
  {
    id: "pulsar-mk87",
    name: "Pulsar MK87 Mechanical Keyboard",
    brand: "Pulsar",
    category: "mice-keyboards",
    price: 195000,
    oldPrice: 240000,
    image: "https://picsum.photos/id/252/1600/1000",
    stock: 24,
    connection: "wired",
    specs: {
      Layout: "87-key TKL",
      Switches: "Pulsar tactile, hot-swap",
      Keycaps: "PBT double-shot",
      Polling: "1,000 Hz",
      Cable: "1.8 m braided USB-C",
      Extras: "Foam + gasket mount",
    },
    description:
      "A tenkeyless deck with gasket mounting and two layers of foam, so it lands soft instead of hollow. Hot-swap sockets let you change switches without a soldering iron.",
  },
  {
    id: "volt-glide",
    name: "Volt Glide Wireless Mouse",
    brand: "Volt",
    category: "mice-keyboards",
    price: 89000,
    oldPrice: 119000,
    image: "https://picsum.photos/id/532/1600/1000",
    stock: 18,
    connection: "wireless",
    specs: {
      Sensor: "Volt 26K optical",
      DPI: "100 – 26,000",
      Buttons: "6 programmable",
      Battery: "Up to 90 hours",
      Weight: "62 g",
      Connection: "2.4 GHz + Bluetooth",
    },
    description:
      "62 grams, a 26K sensor and a 90-hour battery. Pair it over the 2.4 GHz dongle for play and switch to Bluetooth for a laptop bag with no dongle at all.",
  },
  {
    id: "nexa-deskkit",
    name: "Nexa DeskKit Combo",
    brand: "Nexa",
    category: "mice-keyboards",
    price: 149000,
    image: "https://picsum.photos/id/668/1600/1000",
    stock: 11,
    connection: "wireless",
    specs: {
      Includes: "Keyboard + mouse + USB-C receiver",
      Keys: "Scissor low-profile",
      Mouse: "Silent-click, 1,600 DPI",
      Battery: "18 months (keyboard)",
      Connection: "2.4 GHz shared dongle",
      Compatibility: "Windows, macOS, ChromeOS",
    },
    description:
      "One dongle drives both halves of the desk. Low-profile scissor keys stay quiet in shared rooms, and the mouse clicks without a sound.",
  },
  {
    id: "pulsar-vortex",
    name: "Pulsar Vortex Wireless Headset",
    brand: "Pulsar",
    category: "headsets",
    price: 225000,
    oldPrice: 270000,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/headset-pulsar-vortex-b12282bd-1796145886702.webp",
    stock: 9,
    deal: true,
    connection: "wireless",
    specs: {
      Drivers: "50 mm neodymium",
      Audio: "Virtual 7.1 surround",
      Microphone: "Detachable noise-cancelling",
      Battery: "Up to 40 hours",
      Connection: "2.4 GHz low-latency",
      Weight: "312 g",
    },
    description:
      "Fifty-millimetre drivers with a flat mids tuning, so footsteps land where they should. The detachable boom mic cuts keyboard noise on calls, and the battery clears a full weekend.",
  },
  {
    id: "volt-echo",
    name: "Volt Echo Studio Headset",
    brand: "Volt",
    category: "headsets",
    price: 179000,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/headset-volt-echo-28e6cb49-1796145887759.webp",
    stock: 2,
    connection: "wired",
    specs: {
      Drivers: "45 mm bio-cellulose",
      Impedance: "32 Ω",
      Cable: "2 m detachable, coiled",
      Microphone: "In-line, mute switch",
      Frequency: "10 Hz – 40 kHz",
      Weight: "268 g",
    },
    description:
      "A wired monitor you can mix on. Bio-cellulose cones keep the low end honest, and the memory-foam pads stay comfortable past the third hour.",
  },
  {
    id: "nexa-comm",
    name: "Nexa Comm Office Headset",
    brand: "Nexa",
    category: "headsets",
    price: 135000,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/headset-nexa-comm-ade6d5f4-1796145891733.webp",
    stock: 0,
    connection: "wired",
    specs: {
      Drivers: "40 mm",
      Microphone: "Flexible boom, noise gate",
      Connection: "USB-C + 3.5 mm",
      Controls: "Inline volume and mute",
      Compatibility: "Meet, Teams, Zoom",
      Weight: "184 g",
    },
    description:
      "A 184-gram headset built for eight hours of calls, with a noise-gating boom mic and an inline mute you can find without looking.",
  },
  {
    id: "orbitek-cube",
    name: "Orbitek Cube Bluetooth Speaker",
    brand: "Orbitek",
    category: "speakers",
    price: 119000,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/speaker-orbitek-cube-03b80295-1796145931063.webp",
    stock: 16,
    connection: "wireless",
    specs: {
      Output: "20 W stereo",
      Battery: "Up to 16 hours",
      Drivers: "2× full-range + passive radiator",
      Rating: "IPX6 splash resistant",
      Connection: "Bluetooth 5.3",
      Extras: "Stereo pairing",
    },
    description:
      "A desk-and-kitchen speaker with a passive radiator that gives 20 watts somewhere to go. Pair two Cubes for true stereo across a room.",
  },
  {
    id: "pulsar-boom",
    name: "Pulsar Boom Rugged Speaker",
    brand: "Pulsar",
    category: "speakers",
    price: 195000,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/speaker-pulsar-boom-f53fbbb7-1796145892940.webp",
    stock: 7,
    connection: "wireless",
    specs: {
      Output: "30 W",
      Battery: "Up to 24 hours",
      Rating: "IP67 dust and waterproof",
      Dimensions: "22 × 9 cm",
      Connection: "Bluetooth 5.3",
      Extras: "Powerbank output, strap loop",
    },
    description:
      "Rated IP67 and built around rubber end caps, so it rides in a pannier or a canoe without complaint. The battery also charges a phone at the end of the day.",
  },
  {
    id: "volt-mini",
    name: "Volt Mini Pocket Speaker",
    brand: "Volt",
    category: "speakers",
    price: 89000,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/speaker-volt-mini-f955435a-1796145896801.webp",
    stock: 22,
    connection: "wireless",
    specs: {
      Output: "8 W",
      Battery: "Up to 12 hours",
      Rating: "IPX5 splash resistant",
      Weight: "186 g",
      Connection: "Bluetooth 5.3",
      Extras: "Built-in mic for calls",
    },
    description:
      "186 grams of fabric-wrapped sound that clips to a bag and answers calls when your phone is buried. Twelve hours per charge on the trail.",
  },
  {
    id: "hp-pavilion-plus-14",
    name: "HP Pavilion Plus 14",
    brand: "HP",
    category: "laptops",
    price: 1480000,
    oldPrice: 1690000,
    image: "https://picsum.photos/id/445/1600/1000",
    stock: 9,
    deal: true,
    specs: {
      Processador: "Intel Core Ultra 7 155H",
      "Memória": "16 GB LPDDR5x",
      Armazenamento: "512 GB SSD NVMe",
      Tela: '14" 2.8K OLED 120 Hz',
      Portas: "2× USB-C, 2× USB-A, HDMI 2.1",
      Peso: "1,39 kg",
    },
    description:
      "Um 14 polegadas de 1,39 kg com tela OLED 2.8K de 120 Hz, feito para planilhas longas e edição leve. A bateria cobre um dia cheio de reuniões e o teclado retroiluminado aguenta texto até tarde.",
  },
  {
    id: "dell-inspiron-15",
    name: "Dell Inspiron 15",
    brand: "Dell",
    category: "laptops",
    price: 1150000,
    image: "https://picsum.photos/id/201/1600/1000",
    stock: 14,
    specs: {
      Processador: "Intel Core i5-1334U",
      "Memória": "8 GB DDR4",
      Armazenamento: "512 GB SSD NVMe",
      Tela: '15,6" FHD 120 Hz',
      Bateria: "Até 10 horas",
      Peso: "1,62 kg",
    },
    description:
      "O 15 polegadas de entrada para quem vive de texto, planilha e videochamada. Tela FHD de 120 Hz, memória e SSD fáceis de trocar e dobradiça que abre até 180 graus.",
  },
  {
    id: "xiaomi-power-bank-20000",
    name: "Xiaomi Power Bank 20000 33W",
    brand: "Xiaomi",
    category: "power-banks",
    price: 58000,
    oldPrice: 72000,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/xiaomi-power-bank-20000-33w-7577f172-1796148111578.webp",
    stock: 25,
    deal: true,
    specs: {
      Capacidade: "20.000 mAh",
      "Saída": "33 W USB-C + 22,5 W USB-A",
      Recarga: "Cerca de 3,5 horas",
      Portas: "1× USB-C, 2× USB-A",
      Display: "Percentual digital",
      Peso: "434 g",
    },
    description:
      "Dá quatro recargas de celular e ainda sobra bateria para os fones. O display mostra a porcentagem exata e a saída de 33 W devolve metade da carga em meia hora.",
  },
  {
    id: "oraimo-traveler-27000",
    name: "Oraimo Traveler 27000",
    brand: "Oraimo",
    category: "power-banks",
    price: 65000,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/oraimo-traveler-27000-06cbe204-1796148112143.webp",
    stock: 18,
    specs: {
      Capacidade: "27.000 mAh",
      "Saída": "65 W no total (USB-C PD)",
      Recarga: "Cerca de 4 horas com 45 W",
      Portas: "1× USB-C, 2× USB-A",
      Extras: "Alça de tecido e lanterna",
      Peso: "596 g",
    },
    description:
      "Um banco de energia grande para viagem, com alça de tecido e 65 W no total. Alimenta notebook, celular e fone ao mesmo tempo sem perder velocidade.",
  },
  {
    id: "itel-power-pulse-10000",
    name: "Itel Power Pulse 10000",
    brand: "Itel",
    category: "power-banks",
    price: 28500,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/itel-power-pulse-10000-18b91a40-1796148116607.webp",
    stock: 30,
    specs: {
      Capacidade: "10.000 mAh",
      "Saída": "12 W",
      Recarga: "Cerca de 4 horas",
      Portas: "1× USB-A, 1× micro-USB",
      Indicador: "4 LEDs",
      Peso: "210 g",
    },
    description:
      "Compacto o bastante para o bolso da jaqueta, com quatro LEDs que mostram a carga restante. Rende duas recargas completas de celular por dia.",
  },
  {
    id: "xiaomi-buds-5-pro",
    name: "Xiaomi Buds 5 Pro",
    brand: "Xiaomi",
    category: "headsets",
    price: 145000,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/xiaomi-buds-5-pro-ed4488c1-1796148118074.webp",
    stock: 11,
    connection: "wireless",
    specs: {
      Drivers: "11 mm dual-driver",
      Cancelamento: "ANC híbrido até 50 dB",
      Bateria: "Até 40 horas com o estojo",
      Codec: "LDAC, AAC, SBC",
      "Conexão": "Bluetooth 5.4",
      Peso: "5,2 g por fone",
    },
    description:
      "Dois drivers por fone e cancelamento ativo híbrido que corta o ronco do ônibus. O estojo soma 40 horas de música e aceita recarga por cabo ou sem fio.",
  },
  {
    id: "itel-tws-neo",
    name: "Itel TWS Neo",
    brand: "Itel",
    category: "headsets",
    price: 32000,
    oldPrice: 41000,
    image:
      "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/f783946e-ce85-4fb7-b6ea-9dfe45beaebe/itel-tws-neo-734bc411-1796148122017.webp",
    stock: 22,
    deal: true,
    connection: "wireless",
    specs: {
      Drivers: "10 mm",
      Bateria: "Até 24 horas com o estojo",
      "Resistência": "IPX4",
      "Conexão": "Bluetooth 5.3",
      Controles: "Toque nos fones",
      Peso: "48 g com o estojo",
    },
    description:
      "Fones leves com controle por toque e estojo que cabe na palma da mão. A resistência IPX4 segura suor de treino e chuva fina na volta para casa.",
  },
  {
    id: "oraimo-soundbox-2",
    name: "Oraimo SoundBox 2",
    brand: "Oraimo",
    category: "speakers",
    price: 78000,
    image: "https://picsum.photos/id/529/1600/1000",
    stock: 7,
    connection: "wireless",
    specs: {
      "Saída": "25 W estéreo",
      Bateria: "Até 18 horas",
      "Resistência": "IPX5",
      "Conexão": "Bluetooth 5.3",
      Extras: "Entrada para microfone e pareamento duplo",
      Peso: "790 g",
    },
    description:
      "25 W estéreo para sala, quintal e churrasco, com entrada para microfone. Duas SoundBox se pareiam e dobram o palco sonoro.",
  },
];

export const HERO_PRODUCT = PRODUCTS.find((p) => p.id === "volt-aero-14")!;

export const DEALS = PRODUCTS.filter((p) => p.deal);

export function getProduct(id: string | undefined): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function categoryCount(category: Category): number {
  return PRODUCTS.filter((p) => p.category === category).length;
}