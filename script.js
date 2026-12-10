const STORAGE_KEY = "kalkulator-hpp-cafe-v1";
const APP_STORAGE_KEY = "kalkulator-hpp-cafe-v2";

const exampleState = {
  id: "menu-kopi-susu",
  menuName: "Kopi Susu",
  sellingPrice: 18000,
  targetMargin: 60,
  otherCost: 0,
  wastePercent: 0,
  fixedDailyCost: 300000,
  portionsPerDay: 50,
  competitorLow: 0,
  competitorAvg: 0,
  competitorHigh: 0,
  ingredients: [
    { name: "Biji kopi", used: 18, unit: "gr", packSize: 1000, packPrice: 180000, budomari: 100, useBudomari: false },
    { name: "Susu segar", used: 120, unit: "ml", packSize: 1000, packPrice: 22000, budomari: 100, useBudomari: false },
    { name: "Gula aren cair", used: 20, unit: "ml", packSize: 1000, packPrice: 35000, budomari: 100, useBudomari: false },
    { name: "Cup + tutup", used: 1, unit: "pcs", packSize: 1, packPrice: 1140, budomari: 100, useBudomari: false }
  ]
};


const recipeTemplates = [
  {
    key: "spaghetti-bolognese",
    name: "Spaghetti Bolognese",
    aliases: ["spaghetti bolognese", "spageti bolognese", "spaghetti", "spageti", "spaggeti"],
    ingredients: [
      ["Spaghetti kering", 100, "gr", 500, 100],
      ["Daging sapi cincang", 60, "gr", 1000, 90],
      ["Saus tomat", 80, "gr", 1000, 100],
      ["Bawang bombay", 20, "gr", 1000, 85],
      ["Bawang putih", 5, "gr", 1000, 85],
      ["Minyak zaitun/minyak goreng", 10, "ml", 1000, 100],
      ["Garam", 2, "gr", 1000, 100],
      ["Lada hitam bubuk", 1, "gr", 100, 100],
      ["Gula pasir", 3, "gr", 1000, 100],
      ["Oregano kering", 1, "gr", 100, 100],
      ["Keju parmesan parut", 10, "gr", 1000, 100],
      ["Parsley cincang", 2, "gr", 1000, 85]
    ]
  },
  {
    key: "spaghetti-aglio-e-olio",
    name: "Spaghetti Aglio e Olio",
    aliases: ["spaghetti aglio e olio", "aglio e olio", "spageti aglio"],
    ingredients: [
      ["Spaghetti kering", 100, "gr", 500, 100],
      ["Bawang putih", 10, "gr", 1000, 85],
      ["Minyak zaitun", 25, "ml", 1000, 100],
      ["Cabai kering/chili flakes", 2, "gr", 100, 100],
      ["Parsley cincang", 3, "gr", 1000, 85],
      ["Garam", 2, "gr", 1000, 100],
      ["Lada hitam bubuk", 1, "gr", 100, 100],
      ["Keju parmesan parut", 8, "gr", 1000, 100]
    ]
  },
  {
    key: "spaghetti-carbonara",
    name: "Spaghetti Carbonara",
    aliases: ["spaghetti carbonara", "carbonara", "spageti carbonara"],
    ingredients: [
      ["Spaghetti kering", 100, "gr", 500, 100],
      ["Smoked beef/bacon sapi", 40, "gr", 1000, 95],
      ["Telur", 1, "pcs", 30, 100],
      ["Susu cair/krim masak", 60, "ml", 1000, 100],
      ["Keju parmesan parut", 15, "gr", 1000, 100],
      ["Bawang putih", 5, "gr", 1000, 85],
      ["Mentega", 10, "gr", 1000, 100],
      ["Garam", 1, "gr", 1000, 100],
      ["Lada hitam bubuk", 2, "gr", 100, 100],
      ["Parsley cincang", 2, "gr", 1000, 85]
    ]
  },
  {
    key: "kopi-susu",
    name: "Kopi Susu",
    aliases: ["kopi susu", "es kopi susu", "kopi susu gula aren"],
    ingredients: [
      ["Biji kopi", 18, "gr", 1000, 100],
      ["Susu segar", 120, "ml", 1000, 100],
      ["Gula aren cair", 20, "ml", 1000, 100],
      ["Es batu", 80, "gr", 1000, 100],
      ["Cup + tutup", 1, "pcs", 1, 100],
      ["Sedotan", 1, "pcs", 1, 100]
    ]
  },
  {
    key: "matcha-latte",
    name: "Matcha Latte",
    aliases: ["matcha latte", "es matcha", "matcha"],
    ingredients: [
      ["Bubuk matcha", 5, "gr", 1000, 100],
      ["Susu segar", 150, "ml", 1000, 100],
      ["Sirup gula", 15, "ml", 1000, 100],
      ["Es batu", 80, "gr", 1000, 100],
      ["Cup + tutup", 1, "pcs", 1, 100],
      ["Sedotan", 1, "pcs", 1, 100]
    ]
  },
  {
    key: "nasi-goreng",
    name: "Nasi Goreng",
    aliases: ["nasi goreng", "nasgor"],
    ingredients: [
      ["Nasi putih matang", 200, "gr", 1000, 100],
      ["Telur", 1, "pcs", 30, 100],
      ["Ayam fillet", 50, "gr", 1000, 90],
      ["Bawang merah", 10, "gr", 1000, 85],
      ["Bawang putih", 5, "gr", 1000, 85],
      ["Cabai merah", 5, "gr", 1000, 85],
      ["Kecap manis", 15, "ml", 1000, 100],
      ["Saus tiram", 5, "ml", 1000, 100],
      ["Minyak goreng", 15, "ml", 1000, 100],
      ["Garam", 2, "gr", 1000, 100],
      ["Merica bubuk", 1, "gr", 100, 100],
      ["Daun bawang", 5, "gr", 1000, 85],
      ["Kerupuk", 15, "gr", 1000, 100]
    ]
  },
  {
    key: "ayam-geprek",
    name: "Ayam Geprek",
    aliases: ["ayam geprek", "geprek"],
    ingredients: [
      ["Ayam potong", 120, "gr", 1000, 75],
      ["Tepung terigu", 40, "gr", 1000, 100],
      ["Tepung maizena", 10, "gr", 1000, 100],
      ["Telur", 0.5, "pcs", 30, 100],
      ["Cabai rawit", 15, "gr", 1000, 90],
      ["Bawang putih", 5, "gr", 1000, 85],
      ["Minyak goreng", 30, "ml", 1000, 100],
      ["Garam", 2, "gr", 1000, 100],
      ["Merica bubuk", 1, "gr", 100, 100],
      ["Kaldu bubuk", 2, "gr", 1000, 100],
      ["Nasi putih matang", 150, "gr", 1000, 100],
      ["Timun", 20, "gr", 1000, 85]
    ]
  },
  {
    key: "burger-sapi",
    name: "Burger Sapi",
    aliases: ["burger sapi", "beef burger", "burger"],
    ingredients: [
      ["Roti burger", 1, "pcs", 1, 100],
      ["Patty daging sapi", 100, "gr", 1000, 90],
      ["Keju slice", 1, "pcs", 1, 100],
      ["Selada", 15, "gr", 1000, 80],
      ["Tomat", 20, "gr", 1000, 90],
      ["Bawang bombay", 10, "gr", 1000, 85],
      ["Saus tomat", 10, "gr", 1000, 100],
      ["Mayones", 10, "gr", 1000, 100],
      ["Mentega", 5, "gr", 1000, 100],
      ["Garam", 1, "gr", 1000, 100],
      ["Lada hitam bubuk", 1, "gr", 100, 100]
    ]
  },
  {
    key: "mie-goreng",
    name: "Mie Goreng",
    aliases: ["mie goreng", "mi goreng"],
    ingredients: [
      ["Mie telur kering", 100, "gr", 1000, 100],
      ["Telur", 1, "pcs", 30, 100],
      ["Ayam fillet", 50, "gr", 1000, 90],
      ["Kol", 30, "gr", 1000, 85],
      ["Wortel", 20, "gr", 1000, 85],
      ["Bawang merah", 10, "gr", 1000, 85],
      ["Bawang putih", 5, "gr", 1000, 85],
      ["Kecap manis", 15, "ml", 1000, 100],
      ["Saus tiram", 5, "ml", 1000, 100],
      ["Minyak goreng", 15, "ml", 1000, 100],
      ["Garam", 2, "gr", 1000, 100],
      ["Merica bubuk", 1, "gr", 100, 100],
      ["Daun bawang", 5, "gr", 1000, 85]
    ]
  },
  {
    key: "kentang-goreng",
    name: "Kentang Goreng",
    aliases: ["kentang goreng", "french fries", "fries"],
    ingredients: [
      ["Kentang frozen", 150, "gr", 1000, 100],
      ["Minyak goreng", 25, "ml", 1000, 100],
      ["Garam", 2, "gr", 1000, 100],
      ["Saus tomat", 20, "gr", 1000, 100],
      ["Mayones", 15, "gr", 1000, 100],
      ["Kemasan kertas/box", 1, "pcs", 1, 100]
    ]
  },
  {
    key: "chicken-katsu",
    name: "Chicken Katsu",
    aliases: ["chicken katsu", "katsu ayam", "katsu"],
    ingredients: [
      ["Ayam fillet dada", 120, "gr", 1000, 90],
      ["Tepung terigu", 25, "gr", 1000, 100],
      ["Telur", 0.5, "pcs", 30, 100],
      ["Tepung panir", 35, "gr", 1000, 100],
      ["Minyak goreng", 30, "ml", 1000, 100],
      ["Garam", 2, "gr", 1000, 100],
      ["Merica bubuk", 1, "gr", 100, 100],
      ["Bawang putih bubuk", 2, "gr", 100, 100],
      ["Saus katsu/saus tomat", 25, "gr", 1000, 100],
      ["Kol iris", 40, "gr", 1000, 85],
      ["Nasi putih matang", 150, "gr", 1000, 100]
    ]
  }
];

recipeTemplates.push(
  { key:"pizza", name:"Pizza", aliases:["pizza"], ingredients:[["Adonan pizza",180,"gr",1000,100],["Saus tomat pizza",60,"gr",1000,100],["Keju mozzarella",80,"gr",1000,100],["Pepperoni/smoked beef",40,"gr",1000,95],["Paprika",25,"gr",1000,85],["Bawang bombay",20,"gr",1000,85],["Jamur champignon",30,"gr",1000,90],["Oregano kering",1,"gr",100,100],["Minyak zaitun",10,"ml",1000,100],["Box pizza",1,"pcs",1,100]] },
  { key:"steak-sapi", name:"Steak Sapi", aliases:["steak sapi","beef steak","sirloin","tenderloin","ribeye"], ingredients:[["Daging sapi steak",180,"gr",1000,90],["Kentang",150,"gr",1000,85],["Wortel",40,"gr",1000,85],["Buncis",40,"gr",1000,85],["Mentega",15,"gr",1000,100],["Bawang putih",5,"gr",1000,85],["Saus lada hitam",40,"gr",1000,100],["Garam",2,"gr",1000,100],["Lada hitam bubuk",2,"gr",100,100],["Minyak goreng",15,"ml",1000,100]] },
  { key:"salmon", name:"Salmon Panggang", aliases:["salmon"], ingredients:[["Fillet salmon",150,"gr",1000,90],["Kentang",120,"gr",1000,85],["Brokoli",60,"gr",1000,85],["Mentega",15,"gr",1000,100],["Bawang putih",5,"gr",1000,85],["Lemon",20,"gr",1000,85],["Garam",2,"gr",1000,100],["Lada hitam bubuk",1,"gr",100,100],["Minyak zaitun",10,"ml",1000,100]] },
  { key:"fish-and-chips", name:"Fish and Chips", aliases:["fish and chips","fish chips"], ingredients:[["Fillet ikan dori",150,"gr",1000,90],["Tepung terigu",50,"gr",1000,100],["Tepung maizena",20,"gr",1000,100],["Telur",0.5,"pcs",30,100],["Kentang frozen",150,"gr",1000,100],["Minyak goreng",40,"ml",1000,100],["Garam",2,"gr",1000,100],["Merica bubuk",1,"gr",100,100],["Saus tartar/mayones",30,"gr",1000,100],["Lemon",15,"gr",1000,85]] },
  { key:"soto-ayam", name:"Soto Ayam", aliases:["soto ayam","soto"], ingredients:[["Ayam potong",100,"gr",1000,75],["Nasi putih matang",150,"gr",1000,100],["Bihun/soun",30,"gr",1000,100],["Kol",30,"gr",1000,85],["Tauge",30,"gr",1000,90],["Telur rebus",1,"pcs",30,100],["Bawang merah",10,"gr",1000,85],["Bawang putih",5,"gr",1000,85],["Kunyit",5,"gr",1000,85],["Jahe",5,"gr",1000,85],["Serai",5,"gr",1000,80],["Daun jeruk",2,"gr",100,90],["Minyak goreng",15,"ml",1000,100],["Garam",2,"gr",1000,100],["Kaldu bubuk",3,"gr",1000,100],["Jeruk nipis",10,"gr",1000,85],["Bawang goreng",5,"gr",1000,100]] },
  { key:"bakso", name:"Bakso Sapi", aliases:["bakso","baso"], ingredients:[["Bakso sapi",5,"pcs",50,100],["Mie kuning",50,"gr",1000,100],["Bihun",30,"gr",1000,100],["Tetelan/daging sapi",40,"gr",1000,85],["Sawi hijau",30,"gr",1000,85],["Bawang putih",5,"gr",1000,85],["Bawang goreng",5,"gr",1000,100],["Daun bawang",5,"gr",1000,85],["Seledri",3,"gr",1000,85],["Garam",2,"gr",1000,100],["Merica bubuk",1,"gr",100,100],["Kaldu bubuk",3,"gr",1000,100],["Saus sambal",15,"gr",1000,100],["Kecap manis",10,"ml",1000,100]] },
  { key:"sate-ayam", name:"Sate Ayam", aliases:["sate ayam","sate"], ingredients:[["Ayam fillet",120,"gr",1000,90],["Kacang tanah",40,"gr",1000,95],["Kecap manis",20,"ml",1000,100],["Bawang merah",10,"gr",1000,85],["Bawang putih",5,"gr",1000,85],["Cabai rawit",5,"gr",1000,90],["Gula merah",10,"gr",1000,100],["Garam",2,"gr",1000,100],["Minyak goreng",15,"ml",1000,100],["Lontong/nasi",150,"gr",1000,100],["Tusuk sate",10,"pcs",100,100]] },
  { key:"rendang", name:"Rendang Sapi", aliases:["rendang"], ingredients:[["Daging sapi",120,"gr",1000,90],["Santan",100,"ml",1000,100],["Cabai merah",20,"gr",1000,85],["Bawang merah",15,"gr",1000,85],["Bawang putih",8,"gr",1000,85],["Jahe",5,"gr",1000,85],["Lengkuas",8,"gr",1000,85],["Kunyit",5,"gr",1000,85],["Serai",5,"gr",1000,80],["Daun jeruk",2,"gr",100,90],["Daun kunyit",2,"gr",100,90],["Garam",2,"gr",1000,100],["Minyak goreng",15,"ml",1000,100],["Nasi putih matang",150,"gr",1000,100]] },
  { key:"ramen", name:"Ramen", aliases:["ramen"], ingredients:[["Mie ramen",120,"gr",1000,100],["Ayam fillet",60,"gr",1000,90],["Telur",1,"pcs",30,100],["Kaldu ayam",300,"ml",1000,100],["Susu cair/krim",30,"ml",1000,100],["Bawang putih",5,"gr",1000,85],["Jahe",3,"gr",1000,85],["Kecap asin",10,"ml",1000,100],["Minyak wijen",5,"ml",1000,100],["Jagung manis",30,"gr",1000,90],["Daun bawang",5,"gr",1000,85],["Nori",2,"gr",100,100],["Cabai bubuk",2,"gr",100,100]] },
  { key:"salad-caesar", name:"Salad Caesar", aliases:["salad caesar","caesar salad","salad"], ingredients:[["Selada romaine",100,"gr",1000,80],["Ayam fillet panggang",70,"gr",1000,90],["Telur rebus",1,"pcs",30,100],["Roti tawar crouton",30,"gr",1000,95],["Keju parmesan parut",10,"gr",1000,100],["Saus caesar",35,"gr",1000,100],["Tomat ceri",40,"gr",1000,90],["Mentega",5,"gr",1000,100],["Garam",1,"gr",1000,100],["Lada hitam bubuk",1,"gr",100,100]] },
  { key:"sup-jamur", name:"Sup Krim Jamur", aliases:["sup krim jamur","cream soup","sup jamur","mushroom soup"], ingredients:[["Jamur champignon",100,"gr",1000,90],["Susu cair/krim masak",150,"ml",1000,100],["Bawang bombay",25,"gr",1000,85],["Bawang putih",5,"gr",1000,85],["Mentega",15,"gr",1000,100],["Tepung terigu",10,"gr",1000,100],["Kaldu bubuk",3,"gr",1000,100],["Garam",2,"gr",1000,100],["Lada hitam bubuk",1,"gr",100,100],["Parsley cincang",2,"gr",1000,85],["Roti garlic bread",1,"pcs",1,100]] },
  { key:"sandwich", name:"Sandwich", aliases:["sandwich","roti lapis"], ingredients:[["Roti tawar",2,"pcs",20,100],["Smoked beef/ayam",50,"gr",1000,95],["Telur",1,"pcs",30,100],["Keju slice",1,"pcs",1,100],["Selada",20,"gr",1000,80],["Tomat",25,"gr",1000,90],["Mayones",15,"gr",1000,100],["Saus tomat",10,"gr",1000,100],["Mentega",8,"gr",1000,100]] },
  { key:"pancake", name:"Pancake", aliases:["pancake","panekuk"], ingredients:[["Tepung terigu",80,"gr",1000,100],["Susu cair",100,"ml",1000,100],["Telur",1,"pcs",30,100],["Gula pasir",15,"gr",1000,100],["Baking powder",3,"gr",100,100],["Mentega",15,"gr",1000,100],["Sirup maple/madu",20,"ml",1000,100],["Buah stroberi/pisang",40,"gr",1000,85]] },
  { key:"americano", name:"Americano", aliases:["americano","kopi hitam"], ingredients:[["Biji kopi",18,"gr",1000,100],["Air",180,"ml",1000,100],["Es batu",80,"gr",1000,100],["Cup + tutup",1,"pcs",1,100],["Sedotan",1,"pcs",1,100]] },
  { key:"cafe-latte", name:"Cafe Latte", aliases:["cafe latte","caffe latte","latte"], ingredients:[["Biji kopi",18,"gr",1000,100],["Susu segar",180,"ml",1000,100],["Sirup gula",10,"ml",1000,100],["Es batu",80,"gr",1000,100],["Cup + tutup",1,"pcs",1,100],["Sedotan",1,"pcs",1,100]] },
  { key:"cappuccino", name:"Cappuccino", aliases:["cappuccino","kapucino"], ingredients:[["Biji kopi",18,"gr",1000,100],["Susu segar",150,"ml",1000,100],["Bubuk cokelat",2,"gr",1000,100],["Sirup gula",10,"ml",1000,100],["Cup + tutup",1,"pcs",1,100]] },
  { key:"cokelat", name:"Es Cokelat", aliases:["es cokelat","cokelat latte","chocolate latte","coklat"], ingredients:[["Bubuk cokelat",20,"gr",1000,100],["Susu segar",180,"ml",1000,100],["Sirup gula",15,"ml",1000,100],["Es batu",80,"gr",1000,100],["Cup + tutup",1,"pcs",1,100],["Sedotan",1,"pcs",1,100]] },
  { key:"thai-tea", name:"Thai Tea", aliases:["thai tea","teh thailand"], ingredients:[["Bubuk thai tea",20,"gr",1000,100],["Susu evaporasi",60,"ml",1000,100],["Susu kental manis",25,"ml",1000,100],["Gula pasir",10,"gr",1000,100],["Es batu",100,"gr",1000,100],["Cup + tutup",1,"pcs",1,100],["Sedotan",1,"pcs",1,100]] },
  { key:"lemon-tea", name:"Lemon Tea", aliases:["lemon tea","es teh lemon"], ingredients:[["Teh celup/bubuk teh",5,"gr",1000,100],["Lemon",30,"gr",1000,85],["Sirup gula",25,"ml",1000,100],["Air",200,"ml",1000,100],["Es batu",100,"gr",1000,100],["Cup + tutup",1,"pcs",1,100],["Sedotan",1,"pcs",1,100]] }
);

function generateRecipe(menuName) {
  const normalized = normalizeMenuName(menuName);
  if (normalized.length < 3) return null;
  const has = (...words) => words.some((word) => normalized.includes(word));
  const ingredients = [];
  const add = (name, used, unit, packSize, budomari = 100) => {
    if (!ingredients.some((item) => item[0] === name)) ingredients.push([name, used, unit, packSize, budomari]);
  };

  const isDrink = has("kopi", "coffee", "teh", "tea", "jus", "juice", "smoothie", "milkshake", "susu", "matcha", "taro", "red velvet", "soda", "mocktail", "yakult");
  const isDessert = has("cake", "cheesecake", "brownies", "puding", "pudding", "es krim", "ice cream", "waffle", "croissant", "donat", "pisang goreng", "roti bakar");

  if (isDrink) {
    if (has("kopi", "coffee", "espresso")) add("Biji kopi", 18, "gr", 1000);
    if (has("matcha")) add("Bubuk matcha", 5, "gr", 1000);
    if (has("taro")) add("Bubuk taro", 25, "gr", 1000);
    if (has("red velvet")) add("Bubuk red velvet", 25, "gr", 1000);
    if (has("cokelat", "coklat", "chocolate")) add("Bubuk cokelat", 20, "gr", 1000);
    if (has("teh", "tea")) add("Teh", 5, "gr", 1000);
    if (has("alpukat")) add("Alpukat", 100, "gr", 1000, 70);
    if (has("mangga")) add("Mangga", 120, "gr", 1000, 70);
    if (has("stroberi", "strawberry")) add("Stroberi", 80, "gr", 1000, 90);
    if (has("pisang")) add("Pisang", 100, "gr", 1000, 70);
    if (has("lemon")) add("Lemon", 30, "gr", 1000, 85);
    if (has("susu", "latte", "matcha", "taro", "red velvet", "cokelat", "coklat", "milkshake", "smoothie")) add("Susu segar", 150, "ml", 1000);
    if (has("yakult")) add("Yakult", 1, "botol", 1);
    if (has("soda")) add("Air soda", 180, "ml", 1000);
    if (!ingredients.length) add("Bahan utama minuman", 30, "gr", 1000);
    add("Sirup gula", 15, "ml", 1000);
    add("Air", 100, "ml", 1000);
    add("Es batu", 90, "gr", 1000);
    add("Cup + tutup", 1, "pcs", 1);
    add("Sedotan", 1, "pcs", 1);
  } else if (isDessert) {
    add("Tepung terigu", 70, "gr", 1000);
    add("Telur", 1, "pcs", 30);
    add("Gula pasir", 35, "gr", 1000);
    add("Mentega/margarin", 35, "gr", 1000);
    add("Susu cair", 50, "ml", 1000);
    if (has("cokelat", "coklat", "brownies")) add("Bubuk cokelat/cokelat batang", 35, "gr", 1000);
    if (has("keju", "cheesecake")) add("Cream cheese/keju", 60, "gr", 1000);
    if (has("pisang")) add("Pisang", 100, "gr", 1000, 70);
    if (has("stroberi", "strawberry")) add("Stroberi", 50, "gr", 1000, 90);
    add("Baking powder", 3, "gr", 100);
    add("Vanila", 1, "ml", 100);
    add("Kemasan dessert", 1, "pcs", 1);
  } else {
    if (has("nasi", "rice bowl", "ricebowl")) add("Nasi putih matang", 180, "gr", 1000);
    if (has("mie", "mi ", "noodle", "kwetiau", "bihun")) add(has("kwetiau") ? "Kwetiau" : has("bihun") ? "Bihun" : "Mie", 120, "gr", 1000);
    if (has("pasta", "spaghetti", "spageti", "fettuccine", "penne", "macaroni", "makaroni")) add("Pasta kering", 100, "gr", 500);
    if (has("roti", "toast", "burger", "sandwich")) add("Roti", 1, "pcs", 1);
    if (has("kentang")) add("Kentang", 150, "gr", 1000, 85);
    if (has("ayam", "chicken")) add("Ayam", 120, "gr", 1000, 85);
    if (has("sapi", "beef", "daging")) add("Daging sapi", 110, "gr", 1000, 90);
    if (has("kambing")) add("Daging kambing", 120, "gr", 1000, 85);
    if (has("ikan", "dori", "tuna", "salmon", "lele", "nila", "gurame")) add("Ikan", 140, "gr", 1000, 85);
    if (has("udang", "shrimp")) add("Udang", 100, "gr", 1000, 70);
    if (has("cumi")) add("Cumi", 110, "gr", 1000, 80);
    if (has("telur", "omelet", "omelette")) add("Telur", 2, "pcs", 30);
    if (has("tahu")) add("Tahu", 100, "gr", 1000, 95);
    if (has("tempe")) add("Tempe", 100, "gr", 1000, 95);
    if (has("jamur", "mushroom")) add("Jamur", 70, "gr", 1000, 90);
    if (has("keju", "cheese", "mozzarella")) add("Keju", 35, "gr", 1000);
    if (!ingredients.length) add("Bahan utama sesuai menu", 120, "gr", 1000, 90);

    if (has("sambal", "geprek", "balado", "pedas", "rica", "dabu")) {
      add("Cabai merah/rawit", 20, "gr", 1000, 90);
      add("Tomat", 30, "gr", 1000, 90);
    }
    if (has("teriyaki")) { add("Saus teriyaki", 30, "ml", 1000); add("Bawang bombay", 25, "gr", 1000, 85); add("Wijen", 2, "gr", 100); }
    if (has("bbq", "barbeque", "barbecue")) add("Saus BBQ", 35, "gr", 1000);
    if (has("lada hitam", "blackpepper", "black pepper")) { add("Saus lada hitam", 35, "gr", 1000); add("Paprika", 25, "gr", 1000, 85); }
    if (has("saus padang", "padang")) { add("Saus tomat", 35, "gr", 1000); add("Saus sambal", 25, "gr", 1000); add("Jagung manis", 40, "gr", 1000, 90); }
    if (has("kari", "curry")) { add("Bumbu kari", 20, "gr", 1000); add("Santan/susu cair", 80, "ml", 1000); add("Kentang", 60, "gr", 1000, 85); }
    if (has("madu", "honey")) add("Madu", 20, "ml", 1000);
    if (has("kecap")) add("Kecap manis", 20, "ml", 1000);
    if (has("mentega", "butter")) add("Mentega", 20, "gr", 1000);
    if (has("tomat", "bolognese")) add("Saus tomat", 60, "gr", 1000);
    if (has("krim", "creamy", "carbonara", "alfredo")) { add("Susu cair/krim masak", 80, "ml", 1000); add("Keju parmesan parut", 12, "gr", 1000); }
    if (has("asam manis", "sweet sour")) { add("Saus tomat", 35, "gr", 1000); add("Nanas", 35, "gr", 1000, 70); add("Paprika", 25, "gr", 1000, 85); }
    if (has("tepung", "crispy", "katsu", "goreng tepung")) { add("Tepung terigu", 40, "gr", 1000); add("Tepung maizena/panir", 25, "gr", 1000); add("Telur", 0.5, "pcs", 30); }

    add("Bawang merah", 12, "gr", 1000, 85);
    add("Bawang putih", 6, "gr", 1000, 85);
    add("Minyak goreng", 20, "ml", 1000);
    add("Garam", 2, "gr", 1000);
    add("Merica bubuk", 1, "gr", 100);
    add("Gula pasir", 3, "gr", 1000);
    add("Kaldu bubuk", 3, "gr", 1000);
    if (has("sup", "kuah", "soto", "tom yum", "tomyum")) add("Air/kaldu", 300, "ml", 1000);
    if (has("salad", "sayur")) { add("Selada", 70, "gr", 1000, 80); add("Tomat", 40, "gr", 1000, 90); add("Timun", 40, "gr", 1000, 85); }
  }

  return {
    key: `generated-${normalized.replace(/\s+/g, "-")}`,
    name: menuName.trim(),
    aliases: [normalized],
    ingredients,
    generated: true
  };
}


function normalizeMenuName(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function findRecipe(menuName) {
  const normalized = normalizeMenuName(menuName);
  if (!normalized) return null;
  const matches = recipeTemplates.flatMap((recipe) =>
    recipe.aliases
      .filter((alias) => normalized === alias || normalized.includes(alias))
      .map((alias) => ({ recipe, aliasLength: alias.length }))
  );
  matches.sort((a, b) => b.aliasLength - a.aliasLength);
  return matches[0]?.recipe || generateRecipe(menuName);
}

function isPlaceholderIngredients() {
  return state.ingredients.length === 0 || state.ingredients.every((ingredient) => {
    const name = normalizeMenuName(ingredient.name);
    return !name || name === "bahan baru" || name.length <= 2;
  });
}

function isExampleIngredients() {
  const names = state.ingredients.map((ingredient) => normalizeMenuName(ingredient.name));
  return names.join("|") === "biji kopi|susu segar|gula aren cair|cup tutup";
}

function updateRecipeStatus(message) {
  const status = document.querySelector("#recipeStatus");
  if (status) status.textContent = message;
}

function applyRecipe(recipe) {
  state.ingredients = recipe.ingredients.map(([name, used, unit, packSize, budomari]) => {
    const ingredient = {
      name,
      used,
      unit,
      packSize,
      packPrice: 0,
      budomari,
      useBudomari: budomari < 100,
      masterId: null
    };
    const master = findMasterByName(name);
    if (master) {
      ingredient.masterId = master.id;
      copyPackFields(ingredient, master);
      ingredient.packPrice = master.packPrice;
      ingredient.budomari = master.budomari;
      ingredient.useBudomari = master.useBudomari;
    } else {
      syncIngredientToMaster(ingredient);
    }
    return ingredient;
  });
  state.autoRecipeKey = recipe.key;
  renderIngredients();
  calculate();
  updateRecipeStatus(recipe.generated
    ? `Bahan ${recipe.name} sudah disusun otomatis dari nama menunya (${recipe.ingredients.length} bahan). Ini patokan awal, jadi cek lagi takaran/bumbunya lalu isi harga kemasan sesuai harga pasar di tempatmu.`
    : `Bahan ${recipe.name} sudah diisi otomatis (${recipe.ingredients.length} bahan). Tinggal sesuaikan takaran dan isi harga kemasan sesuai harga pasar di tempatmu. Harga yang sudah ada di master bahan otomatis dipakai lagi.`);
}

function autoFillRecipe(force = false) {
  const recipe = findRecipe(state.menuName);
  if (!recipe) {
    updateRecipeStatus("Ketik nama menu yang lebih lengkap, nanti bahan dan bumbunya disusun otomatis mengikuti menu tersebut.");
    return false;
  }
  if (!force && state.autoRecipeKey === recipe.key) return true;
  applyRecipe(recipe);
  return true;
}

function numberValue(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}


const MONEY_FIELD_KEYS = new Set(["sellingPrice", "otherCost", "fixedDailyCost", "competitorLow", "competitorAvg", "competitorHigh"]);

function parseMoneyValue(value) {
  if (typeof value === "number") return numberValue(value);
  let text = String(value ?? "").trim().replace(/rp/gi, "").replace(/\s+/g, "");
  if (!text) return 0;
  text = text.replace(/[^0-9.,-]/g, "");
  if (!text || text === "-" || text === "," || text === ".") return 0;
  let normalized;
  if (text.includes(",")) {
    const [integerPart, ...decimalParts] = text.split(",");
    const integerDigits = integerPart.replace(/\D/g, "") || "0";
    const decimalDigits = decimalParts.join("").replace(/\D/g, "").slice(0, 2);
    normalized = decimalDigits ? `${integerDigits}.${decimalDigits}` : integerDigits;
  } else if (text.includes(".")) {
    // Format Indonesia: titik selalu pemisah ribuan, koma untuk desimal.
    normalized = text.replace(/\D/g, "");
  } else {
    normalized = text.replace(/\D/g, "");
  }
  return numberValue(normalized);
}

function formatMoneyValue(value) {
  return new Intl.NumberFormat("id-ID", { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(parseMoneyValue(value));
}

function formatMoneyText(text) {
  const raw = String(text ?? "").replace(/rp/gi, "").replace(/\s+/g, "");
  if (!raw) return "";
  if (raw.includes(",")) {
    const [integerPart, ...decimalParts] = raw.split(",");
    const integerDigits = (integerPart.replace(/\D/g, "") || "0").replace(/^0+(?=\d)/, "");
    const grouped = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(Number(integerDigits));
    const decimalDigits = decimalParts.join("").replace(/\D/g, "").slice(0, 2);
    return `${grouped},${decimalDigits}`;
  }
  return formatMoneyValue(parseMoneyValue(raw));
}

function formatMoneyInput(input) {
  const oldValue = input.value;
  const caret = input.selectionStart ?? oldValue.length;
  const significantBeforeCaret = (oldValue.slice(0, caret).match(/[0-9,]/g) || []).length;
  const formatted = formatMoneyText(oldValue);
  if (formatted === oldValue) return parseMoneyValue(formatted);
  input.value = formatted;
  let seen = 0;
  let position = formatted.length;
  for (let index = 0; index < formatted.length; index += 1) {
    if (/[0-9,]/.test(formatted[index])) seen += 1;
    if (seen >= significantBeforeCaret) { position = index + 1; break; }
  }
  if (significantBeforeCaret === 0) position = 0;
  try { input.setSelectionRange(position, position); } catch { /* input type may not support selection */ }
  return parseMoneyValue(formatted);
}

const FRACTION_WORDS = {
  "setengah": 1 / 2,
  "seperdua": 1 / 2,
  "seperempat": 1 / 4,
  "sepertiga": 1 / 3,
  "seperdelapan": 1 / 8,
  "seperlima": 1 / 5,
  "seperenam": 1 / 6,
  "sepertujuh": 1 / 7,
  "seperseembilan": 1 / 9,
  "sepersepuluh": 1 / 10,
  "tiga perempat": 3 / 4,
  "dua pertiga": 2 / 3,
  "satu setengah": 1.5,
  "satu seperempat": 1.25,
  "satu sepertiga": 1 + 1 / 3
};

function parseDecimalText(text) {
  const cleaned = text.trim().replace(/\s+/g, "");
  if (!/^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(cleaned)) return null;
  const normalized = cleaned.includes(",")
    ? cleaned.replace(/\./g, "").replace(",", ".")
    : cleaned;
  const number = Number(normalized);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

function parseQuantity(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) && value >= 0 ? value : null;
  }
  if (typeof value !== "string") return null;

  const text = value.trim().toLowerCase().replace(/([a-z])-(?=[a-z])/g, "$1 ").replace(/\s+/g, " ");
  if (!text) return null;
  if (Object.hasOwn(FRACTION_WORDS, text)) return FRACTION_WORDS[text];

  const unicodeFractions = { "½": 1 / 2, "¼": 1 / 4, "¾": 3 / 4, "⅓": 1 / 3, "⅔": 2 / 3, "⅛": 1 / 8 };
  const unicodeMatch = text.match(/^(\d+(?:[.,]\d+)?)?\s*([½¼¾⅓⅔⅛])$/);
  if (unicodeMatch) {
    const whole = unicodeMatch[1] ? parseDecimalText(unicodeMatch[1]) : 0;
    return whole === null ? null : whole + unicodeFractions[unicodeMatch[2]];
  }

  const fractionMatch = text.match(/^(?:(\d+(?:[.,]\d+)?)\s+)?(\d+)\s*\/\s*(\d+)$/);
  if (fractionMatch) {
    const whole = fractionMatch[1] ? parseDecimalText(fractionMatch[1]) : 0;
    const numerator = Number(fractionMatch[2]);
    const denominator = Number(fractionMatch[3]);
    if (whole === null || !denominator) return null;
    return whole + numerator / denominator;
  }

  return parseDecimalText(text);
}

function quantityValue(value) {
  const parsed = parseQuantity(value);
  return parsed === null ? 0 : parsed;
}

function formatQuantity(value) {
  const number = quantityValue(value);
  if (!number) return "0";
  return String(Number(number.toFixed(4))).replace(".", ",");
}

function quantityDisplay(ingredient) {
  return typeof ingredient.usedText === "string" && ingredient.usedText.trim()
    ? ingredient.usedText
    : formatQuantity(ingredient.used);
}


const BASE_UNITS = ["gr", "ml", "pcs"];
const PACK_UNITS = ["gr", "kg", "ml", "liter", "pcs", "botol", "pack", "sachet", "kaleng"];
const CONTAINER_PACK_UNITS = new Set(["botol", "pack", "sachet", "kaleng"]);

function normalizeBaseUnit(value) {
  const unit = String(value || "").trim().toLowerCase();
  if (["gr", "gram", "g", "kg"].includes(unit)) return "gr";
  if (["ml", "liter", "l"].includes(unit)) return "ml";
  if (["pcs", "pc", "lembar", "porsi", "buah", "butir"].includes(unit)) return "pcs";
  return "gr";
}

function normalizePackUnit(value, baseUnit = "gr") {
  const unit = String(value || "").trim().toLowerCase();
  if (unit === "gram" || unit === "g") return "gr";
  if (unit === "l") return "liter";
  if (PACK_UNITS.includes(unit)) return unit;
  return normalizeBaseUnit(baseUnit);
}

function normalizePackFields(item) {
  const originalUnit = String(item.unit || "").trim().toLowerCase();
  item.unit = normalizeBaseUnit(originalUnit);
  if (originalUnit === "kg") item.used = quantityValue(item.used) * 1000;
  if (originalUnit === "liter" || originalUnit === "l") item.used = quantityValue(item.used) * 1000;
  item.packSize = numberValue(item.packSize) || 1;
  item.packUnit = normalizePackUnit(item.packUnit, item.unit);
  item.packContentSize = numberValue(item.packContentSize) || item.packSize || 1;
  item.packContentUnit = normalizeBaseUnit(item.packContentUnit || item.unit);
  return item;
}

function packBaseSize(item) {
  const packSize = numberValue(item.packSize);
  const packUnit = normalizePackUnit(item.packUnit, item.unit);
  const baseUnit = normalizeBaseUnit(item.unit);
  if (!packSize) return { size: 0, compatible: false, message: "Isi kemasan belum diisi." };
  if (CONTAINER_PACK_UNITS.has(packUnit)) {
    const contentSize = numberValue(item.packContentSize);
    const contentUnit = normalizeBaseUnit(item.packContentUnit || baseUnit);
    if (!contentSize) return { size: 0, compatible: false, message: `Isi bersih per ${packUnit} belum diisi.` };
    if (contentUnit !== baseUnit) {
      return { size: 0, compatible: false, message: `Satuan dipakai ${baseUnit}, tetapi isi bersih kemasan ${contentUnit}. Samakan dulu satuannya.` };
    }
    return { size: packSize * contentSize, compatible: true, message: "" };
  }
  const dimensions = { gr: "gr", kg: "gr", ml: "ml", liter: "ml", pcs: "pcs" };
  if (dimensions[packUnit] !== baseUnit) {
    return { size: 0, compatible: false, message: `Satuan dipakai ${baseUnit}, tetapi isi kemasan ${packUnit}. Pilih satuan kemasan yang sejenis.` };
  }
  const factor = packUnit === "kg" || packUnit === "liter" ? 1000 : 1;
  return { size: packSize * factor, compatible: true, message: "" };
}

function copyPackFields(target, source) {
  normalizePackFields(source);
  target.unit = source.unit;
  target.packSize = source.packSize;
  target.packUnit = source.packUnit;
  target.packContentSize = source.packContentSize;
  target.packContentUnit = source.packContentUnit;
  return target;
}

function packLabel(item) {
  normalizePackFields(item);
  if (CONTAINER_PACK_UNITS.has(item.packUnit)) {
    return `${formatQuantity(item.packSize)} ${item.packUnit} × ${formatQuantity(item.packContentSize)} ${item.packContentUnit}`;
  }
  return `${formatQuantity(item.packSize)} ${item.packUnit}`;
}

function unitOptions(selected) {
  return BASE_UNITS.map((unit) => `<option value="${unit}" ${unit === selected ? "selected" : ""}>${unit}</option>`).join("");
}

function packUnitOptions(selected) {
  return PACK_UNITS.map((unit) => `<option value="${unit}" ${unit === selected ? "selected" : ""}>${unit}</option>`).join("");
}

function packSizeCell(item, index, master = false) {
  normalizePackFields(item);
  const indexAttr = master ? `data-master-index="${index}"` : `data-index="${index}"`;
  const keyAttr = (key) => master ? `data-master-key="${key}"` : `data-key="${key}"`;
  const container = CONTAINER_PACK_UNITS.has(item.packUnit);
  return `<div class="pack-size-cell">
    <div class="pack-size-main">
      <input ${indexAttr} ${keyAttr("packSize")} type="number" min="0" step="any" value="${item.packSize}" aria-label="Isi kemasan ${escapeHtml(item.name)}">
      <select ${indexAttr} ${keyAttr("packUnit")} aria-label="Satuan kemasan ${escapeHtml(item.name)}">${packUnitOptions(item.packUnit)}</select>
    </div>
    ${container ? `<div class="pack-content-row"><span>isi bersih</span><input ${indexAttr} ${keyAttr("packContentSize")} type="number" min="0" step="any" value="${item.packContentSize}" aria-label="Isi bersih per ${item.packUnit} ${escapeHtml(item.name)}"><select ${indexAttr} ${keyAttr("packContentUnit")} aria-label="Satuan isi bersih ${escapeHtml(item.name)}">${unitOptions(item.packContentUnit)}</select></div>` : ""}
  </div>`;
}

function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeMenu(menu) {
  const normalized = { ...structuredClone(exampleState), ...menu };
  normalized.id = normalized.id || uid("menu");
  normalized.competitorLow = numberValue(normalized.competitorLow);
  normalized.competitorAvg = numberValue(normalized.competitorAvg);
  normalized.competitorHigh = numberValue(normalized.competitorHigh);
  normalized.ingredients = (Array.isArray(normalized.ingredients) ? normalized.ingredients : []).map((ingredient) => {
    const normalizedIngredient = {
      budomari: 100,
      useBudomari: Number(ingredient.budomari ?? 100) < 100,
      masterId: null,
      ...ingredient
    };
    const parsedUsed = parseQuantity(normalizedIngredient.usedText ?? normalizedIngredient.used);
    normalizedIngredient.used = parsedUsed === null ? quantityValue(normalizedIngredient.used) : parsedUsed;
    if (typeof normalizedIngredient.usedText !== "string" || parseQuantity(normalizedIngredient.usedText) === null) {
      delete normalizedIngredient.usedText;
    }
    delete normalizedIngredient.usedInvalid;
    return normalizePackFields(normalizedIngredient);
  });
  return normalized;
}

function emptyMenuState() {
  return {
    id: uid("menu"),
    menuName: "",
    sellingPrice: 0,
    targetMargin: 60,
    otherCost: 0,
    wastePercent: 0,
    fixedDailyCost: 0,
    portionsPerDay: 0,
    competitorLow: 0,
    competitorAvg: 0,
    competitorHigh: 0,
    autoRecipeKey: null,
    ingredients: []
  };
}

function emptyAppState() {
  const menu = emptyMenuState();
  return {
    menus: [menu],
    activeMenuId: menu.id,
    masterIngredients: []
  };
}

function masterFromIngredient(ingredient) {
  return {
    id: ingredient.masterId || uid("bahan"),
    name: ingredient.name || "Bahan baru",
    unit: normalizeBaseUnit(ingredient.unit),
    packSize: numberValue(ingredient.packSize) || 1,
    packUnit: normalizePackUnit(ingredient.packUnit, ingredient.unit),
    packContentSize: numberValue(ingredient.packContentSize) || numberValue(ingredient.packSize) || 1,
    packContentUnit: normalizeBaseUnit(ingredient.packContentUnit || ingredient.unit),
    packPrice: numberValue(ingredient.packPrice),
    budomari: ingredient.budomari ?? 100,
    useBudomari: Boolean(ingredient.useBudomari),
    updatedAt: new Date().toISOString()
  };
}

function buildMasterFromMenus(menus) {
  const masters = [];
  menus.forEach((menu) => {
    menu.ingredients.forEach((ingredient) => {
      const key = normalizeMenuName(ingredient.name);
      let master = masters.find((item) => normalizeMenuName(item.name) === key);
      if (!master) {
        master = masterFromIngredient(ingredient);
        masters.push(master);
      } else if (!master.packPrice && ingredient.packPrice) {
        Object.assign(master, masterFromIngredient({ ...ingredient, masterId: master.id }));
      }
      ingredient.masterId = master.id;
    });
  });
  return masters;
}

function normalizeMaster(master) {
  const normalized = { budomari: 100, useBudomari: Number(master.budomari ?? 100) < 100, ...master };
  normalized.id = normalized.id || uid("bahan");
  normalized.name = normalized.name || "Bahan baru";
  normalized.packPrice = numberValue(normalized.packPrice);
  return normalizePackFields(normalized);
}

function loadAppState() {
  try {
    const saved = JSON.parse(localStorage.getItem(APP_STORAGE_KEY));
    if (saved && Array.isArray(saved.menus) && saved.menus.length) {
      saved.menus = saved.menus.map(normalizeMenu);
      saved.masterIngredients = Array.isArray(saved.masterIngredients) ? saved.masterIngredients.map(normalizeMaster) : buildMasterFromMenus(saved.menus);
      saved.activeMenuId = saved.menus.some((menu) => menu.id === saved.activeMenuId) ? saved.activeMenuId : saved.menus[0].id;
      return saved;
    }
  } catch {}

  let firstMenu = normalizeMenu(structuredClone(exampleState));
  try {
    const legacy = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (legacy && Array.isArray(legacy.ingredients)) firstMenu = normalizeMenu(legacy);
  } catch {}
  const menus = [firstMenu];
  return {
    menus,
    activeMenuId: firstMenu.id,
    masterIngredients: buildMasterFromMenus(menus)
  };
}

let appState = loadAppState();
let suppressAutoSync = false;
let state = appState.menus.find((menu) => menu.id === appState.activeMenuId) || appState.menus[0];

function saveAppState() {
  appState.activeMenuId = state.id;
  localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(appState));
}

function findMasterByName(name) {
  const key = normalizeMenuName(name);
  return appState.masterIngredients.find((master) => normalizeMenuName(master.name) === key) || null;
}

function syncIngredientToMaster(ingredient) {
  let master = appState.masterIngredients.find((item) => item.id === ingredient.masterId) || findMasterByName(ingredient.name);
  if (!master) {
    master = masterFromIngredient(ingredient);
    appState.masterIngredients.push(master);
  } else {
    master.name = ingredient.name;
    copyPackFields(master, ingredient);
    master.packPrice = numberValue(ingredient.packPrice);
    master.budomari = ingredient.budomari ?? 100;
    master.useBudomari = Boolean(ingredient.useBudomari);
    master.updatedAt = new Date().toISOString();
  }
  ingredient.masterId = master.id;
  return master;
}

function applyMasterToIngredients(master) {
  appState.menus.forEach((menu) => {
    menu.ingredients.forEach((ingredient) => {
      if (ingredient.masterId !== master.id) return;
      ingredient.name = master.name;
      copyPackFields(ingredient, master);
      ingredient.packPrice = master.packPrice;
      ingredient.budomari = master.budomari;
      ingredient.useBudomari = master.useBudomari;
    });
  });
}

const fields = {
  menuName: document.querySelector("#menuName"),
  sellingPrice: document.querySelector("#sellingPrice"),
  targetMargin: document.querySelector("#targetMargin"),
  otherCost: document.querySelector("#otherCost"),
  wastePercent: document.querySelector("#wastePercent"),
  fixedDailyCost: document.querySelector("#fixedDailyCost"),
  portionsPerDay: document.querySelector("#portionsPerDay"),
  competitorLow: document.querySelector("#competitorLow"),
  competitorAvg: document.querySelector("#competitorAvg"),
  competitorHigh: document.querySelector("#competitorHigh")
};

const rows = document.querySelector("#ingredientRows");
const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !Array.isArray(saved.ingredients)) return structuredClone(exampleState);
    saved.autoRecipeKey = saved.autoRecipeKey || null;
    saved.ingredients = saved.ingredients.map((ingredient) => ({ budomari: 100, useBudomari: Number(ingredient.budomari ?? 100) < 100, ...ingredient }));
    return saved;
  } catch {
    return structuredClone(exampleState);
  }
}


function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function ingredientCost(ingredient) {
  const pack = packBaseSize(ingredient);
  const budomari = ingredient.useBudomari ? Math.min(numberValue(ingredient.budomari ?? 100), 100) : 100;
  if (!pack.compatible || !pack.size || !budomari) return 0;
  const usablePackSize = pack.size * budomari / 100;
  return quantityValue(ingredient.used) / usablePackSize * numberValue(ingredient.packPrice);
}

function changeBaseUnit(item, value) {
  normalizePackFields(item);
  item.unit = normalizeBaseUnit(value);
  if (CONTAINER_PACK_UNITS.has(item.packUnit)) {
    item.packContentUnit = item.unit;
  } else {
    const dimensions = { gr: "gr", kg: "gr", ml: "ml", liter: "ml", pcs: "pcs" };
    if (dimensions[item.packUnit] !== item.unit) item.packUnit = item.unit;
  }
}

function changePackUnit(item, value) {
  normalizePackFields(item);
  const previous = packBaseSize(item);
  const nextUnit = normalizePackUnit(value, item.unit);
  if (nextUnit === item.packUnit) return;
  if (CONTAINER_PACK_UNITS.has(nextUnit)) {
    item.packContentSize = previous.compatible && previous.size ? previous.size : (numberValue(item.packContentSize) || 1);
    item.packContentUnit = item.unit;
    item.packSize = 1;
  } else if (CONTAINER_PACK_UNITS.has(item.packUnit)) {
    const factor = nextUnit === "kg" || nextUnit === "liter" ? 1000 : 1;
    item.packSize = previous.compatible && previous.size ? previous.size / factor : 1;
  } else {
    const oldFactor = item.packUnit === "kg" || item.packUnit === "liter" ? 1000 : 1;
    const newFactor = nextUnit === "kg" || nextUnit === "liter" ? 1000 : 1;
    const dimensions = { gr: "gr", kg: "gr", ml: "ml", liter: "ml", pcs: "pcs" };
    if (dimensions[item.packUnit] === dimensions[nextUnit]) {
      item.packSize = numberValue(item.packSize) * oldFactor / newFactor;
    }
  }
  item.packUnit = nextUnit;
}

function renderIngredients() {
  if (!state.ingredients.length) {
    rows.innerHTML = `<tr><td class="empty-ingredients" colspan="9">Belum ada bahan di menu ini. Klik <strong>+ Tambah bahan</strong> untuk menambahkan bahan lagi.</td></tr>`;
    return;
  }
  rows.innerHTML = state.ingredients.map((ingredient, index) => `
    <tr>
      <td><input data-index="${index}" data-key="name" type="text" value="${escapeHtml(ingredient.name)}"></td>
      <td><input data-index="${index}" data-key="used" type="text" inputmode="text" autocomplete="off" spellcheck="false" class="${ingredient.usedInvalid ? "invalid-input" : ""}" aria-invalid="${ingredient.usedInvalid ? "true" : "false"}" title="Bisa ditulis 1/2, 1/4, 1/3, 1 1/2, setengah, seperempat, atau sepertiga." placeholder="1/2" value="${escapeHtml(quantityDisplay(ingredient))}"></td>
      <td><select class="unit-select" data-index="${index}" data-key="unit" aria-label="Satuan dipakai ${escapeHtml(ingredient.name)}">${unitOptions(normalizeBaseUnit(ingredient.unit))}</select></td>
      <td>${packSizeCell(ingredient, index)}</td>
      <td class="pack-price-column"><input class="pack-price-input money-input" data-index="${index}" data-key="packPrice" type="text" inputmode="decimal" autocomplete="off" value="${formatMoneyValue(ingredient.packPrice)}" aria-label="Harga kemasan ${escapeHtml(ingredient.name)}"></td>
      <td>
        <select data-index="${index}" data-key="mode" aria-label="Mode budomari ${escapeHtml(ingredient.name)}">
          <option value="non-budomari" ${ingredient.useBudomari ? "" : "selected"}>Non-budomari</option>
          <option value="budomari" ${ingredient.useBudomari ? "selected" : ""}>Budomari</option>
        </select>
      </td>
      <td><input data-index="${index}" data-key="budomari" type="number" min="0" max="100" step="0.5" value="${ingredient.budomari ?? 100}" ${ingredient.useBudomari ? "" : "disabled"} title="Aktif hanya pada mode Budomari."></td>
      <td class="cost ${packBaseSize(ingredient).compatible ? "" : "unit-warning"}" title="${escapeHtml(packBaseSize(ingredient).message)}">${packBaseSize(ingredient).compatible ? rupiah.format(ingredientCost(ingredient)) : "Cek satuan"}</td>
      <td class="action-column"><button class="remove remove-ingredient" type="button" data-remove="${index}" aria-label="Hapus bahan ${escapeHtml(ingredient.name)} dari menu ini" title="Hapus bahan ini dari menu aktif">× Hapus</button></td>
    </tr>
  `).join("");
}

function setText(id, value) {
  document.querySelector(id).textContent = value;
}

function computeMenu(menu) {
  const ingredientSubtotal = menu.ingredients.reduce((total, item) => total + ingredientCost(item), 0);
  const waste = ingredientSubtotal * numberValue(menu.wastePercent) / 100;
  const hpp = ingredientSubtotal + waste + numberValue(menu.otherCost);
  const sellingPrice = numberValue(menu.sellingPrice);
  const margin = sellingPrice - hpp;
  const marginPercent = sellingPrice ? margin / sellingPrice * 100 : 0;
  const targetMargin = Math.min(numberValue(menu.targetMargin), 95);
  const recommended = hpp && targetMargin < 100
    ? Math.ceil((hpp / (1 - targetMargin / 100)) / 500) * 500
    : 0;
  const portions = numberValue(menu.portionsPerDay);
  const dailyGross = margin * portions;
  const dailyNet = dailyGross - numberValue(menu.fixedDailyCost);
  const breakEven = margin > 0 ? Math.ceil(numberValue(menu.fixedDailyCost) / margin) : null;
  return { ingredientSubtotal, waste, hpp, sellingPrice, margin, marginPercent, recommended, dailyGross, dailyNet, breakEven };
}

function renderMenuTabs() {
  const tabs = document.querySelector("#menuTabs");
  if (!tabs) return;
  tabs.innerHTML = appState.menus.map((menu) => {
    const result = computeMenu(menu);
    return `<button type="button" class="menu-tab ${menu.id === state.id ? "active" : ""}" data-menu-id="${menu.id}">
      <span>${escapeHtml(menu.menuName || "Menu tanpa nama")}</span>
      <small>HPP ${rupiah.format(result.hpp)} · Margin ${result.marginPercent.toFixed(0)}%</small>
    </button>`;
  }).join("");
}

function renderMaster() {
  const body = document.querySelector("#masterRows");
  if (!body) return;
  body.innerHTML = appState.masterIngredients.map((master, index) => `
    <tr>
      <td><input data-master-index="${index}" data-master-key="name" type="text" value="${escapeHtml(master.name)}"></td>
      <td><select class="unit-select" data-master-index="${index}" data-master-key="unit" aria-label="Satuan master ${escapeHtml(master.name)}">${unitOptions(normalizeBaseUnit(master.unit))}</select></td>
      <td>${packSizeCell(master, index, true)}</td>
      <td class="pack-price-column"><input class="pack-price-input money-input" data-master-index="${index}" data-master-key="packPrice" type="text" inputmode="decimal" autocomplete="off" value="${formatMoneyValue(master.packPrice)}" aria-label="Harga kemasan master ${escapeHtml(master.name)}"></td>
      <td>
        <select data-master-index="${index}" data-master-key="mode">
          <option value="non-budomari" ${master.useBudomari ? "" : "selected"}>Non-budomari</option>
          <option value="budomari" ${master.useBudomari ? "selected" : ""}>Budomari</option>
        </select>
      </td>
      <td><input data-master-index="${index}" data-master-key="budomari" type="number" min="0" max="100" step="0.5" value="${master.budomari ?? 100}" ${master.useBudomari ? "" : "disabled"}></td>
      <td class="updated-at">${master.updatedAt ? new Date(master.updatedAt).toLocaleDateString("id-ID") : "-"}</td>
      <td><button class="remove" type="button" data-remove-master="${index}" aria-label="Hapus bahan master">×</button></td>
    </tr>
  `).join("");
}

function roundUp500(value) {
  return Math.ceil(value / 500) * 500;
}

function priceForMargin(hpp, marginPercent) {
  if (!hpp || marginPercent >= 100) return 0;
  return roundUp500(hpp / (1 - marginPercent / 100));
}

function pricingMargins(menu) {
  const target = numberValue(menu.targetMargin);
  const ideal = target > 0 ? Math.min(target, 90) : 60;
  const hemat = ideal > 40 ? Math.max(40, ideal - 10) : Math.max(0, ideal - 10);
  const premium = Math.min(85, ideal + 10);
  return { hemat, ideal, premium: Math.max(premium, ideal) };
}

function pricingOptions(menu, result) {
  const margins = pricingMargins(menu);
  const portions = numberValue(menu.portionsPerDay);
  const fixed = numberValue(menu.fixedDailyCost);
  return [
    { key: "hemat", label: "Hemat", note: "Margin lebih rendah, harga lebih ramah buat pembeli.", targetMargin: margins.hemat },
    { key: "ideal", label: "Ideal", note: "Mengikuti target margin yang kamu atur.", targetMargin: margins.ideal },
    { key: "premium", label: "Premium", note: "Margin lebih tinggi, cocok kalau porsi/kualitas di atas rata-rata.", targetMargin: margins.premium }
  ].map((option) => {
    const price = priceForMargin(result.hpp, option.targetMargin);
    const margin = price - result.hpp;
    return {
      ...option,
      price,
      margin,
      marginPercent: price ? margin / price * 100 : 0,
      dailyNet: portions ? margin * portions - fixed : null,
      breakEven: margin > 0 ? Math.ceil(fixed / margin) : null
    };
  });
}

function evaluateSellingPrice(menu, result) {
  const selling = result.sellingPrice;
  const margins = pricingMargins(menu);
  const competitor = [menu.competitorLow, menu.competitorAvg, menu.competitorHigh]
    .map(numberValue).filter((value) => value > 0);
  const hasCompetitor = competitor.length > 0;
  const rangeMin = hasCompetitor ? Math.min(...competitor) : 0;
  const rangeMax = hasCompetitor ? Math.max(...competitor) : 0;
  const avg = numberValue(menu.competitorAvg);
  const marginText = `margin ${result.marginPercent.toFixed(1).replace(".", ",")}% (${rupiah.format(result.margin)}/porsi)`;
  let position = "";
  if (hasCompetitor) {
    if (selling < rangeMin) position = ` Harganya di bawah rentang kompetitor (${rupiah.format(rangeMin)}–${rupiah.format(rangeMax)}).`;
    else if (selling > rangeMax) position = ` Harganya di atas rentang kompetitor (${rupiah.format(rangeMin)}–${rupiah.format(rangeMax)}).`;
    else position = ` Harganya masih di dalam rentang kompetitor (${rupiah.format(rangeMin)}–${rupiah.format(rangeMax)})${avg ? (selling <= avg ? ", di bawah atau sama dengan rata-rata kompetitor" : ", di atas rata-rata kompetitor") : ""}.`;
  }
  const basis = hasCompetitor ? "" : " Penilaian ini hanya dari margin dan HPP karena harga kompetitor belum diisi.";

  if (!selling) {
    return { level: "warn", text: `Harga jual belum diisi. Pakai salah satu rekomendasi di bawah atau isi harga jualmu sendiri.${basis}` };
  }
  if (result.margin <= 0) {
    return { level: "bad", text: `Kemurahan: harga jual ${rupiah.format(selling)} belum menutup HPP ${rupiah.format(result.hpp)}, jadi tiap porsi masih rugi.${position}${basis}` };
  }
  if (result.marginPercent < 40) {
    return { level: "warn", text: `Kemurahan: ${marginText} masih di bawah patokan sehat 40% untuk cafe, jadi ruang buat biaya tetap dan promo tipis.${position}${basis}` };
  }
  if (hasCompetitor && selling > rangeMax * 1.05) {
    return { level: "warn", text: `Kemahalan: ${marginText} memang sehat, tapi harganya lebih dari 5% di atas kompetitor tertinggi, jadi pembeli bisa merasa tidak worth it kecuali porsi/kualitasmu memang di atas mereka.${position}` };
  }
  if (hasCompetitor && selling < rangeMin && result.marginPercent < margins.ideal) {
    return { level: "warn", text: `Kemurahan: ${marginText} belum mencapai target ${margins.ideal}% dan harganya masih di bawah kompetitor termurah, jadi masih ada ruang buat naik harga.${position}` };
  }
  if (!hasCompetitor && result.marginPercent >= 90) {
    return { level: "warn", text: `Kemahalan dari sisi margin: ${marginText} sangat tinggi dibanding HPP-nya. Cek harga kompetitor dulu sebelum memakai harga setinggi ini.${basis}` };
  }
  return { level: "good", text: `Pas: ${marginText} sudah sehat${result.marginPercent >= margins.ideal ? " dan mencapai target marginmu" : `, mendekati target ${margins.ideal}%`}.${position}${basis}` };
}

function renderPricing(result) {
  const warning = document.querySelector("#pricingWarning");
  const verdict = document.querySelector("#priceVerdict");
  const container = Object.entries(fields).forEach(([key, input]) => {
  if (!MONEY_FIELD_KEYS.has(key)) return;
  input.addEventListener("blur", () => {
    input.value = key.startsWith("competitor") && !numberValue(state[key]) ? "" : formatMoneyValue(state[key]);
  });
});

document.querySelector("#pricingOptions");
  if (!warning || !verdict || !container) return;

  if (!result.hpp) {
    warning.hidden = false;
    verdict.hidden = true;
    container.innerHTML = "";
    return;
  }
  warning.hidden = true;
  verdict.hidden = false;

  const evaluation = evaluateSellingPrice(state, result);
  verdict.className = `status ${evaluation.level}`;
  verdict.textContent = `Harga jual saat ini ${result.sellingPrice ? rupiah.format(result.sellingPrice) : "belum diisi"} — ${evaluation.text}`;

  container.innerHTML = pricingOptions(state, result).map((option) => `
    <article class="pricing-option ${option.key === "ideal" ? "featured" : ""}">
      <p class="eyebrow">${option.label} · target margin ${option.targetMargin}%</p>
      <strong class="pricing-price">${rupiah.format(option.price)}</strong>
      <p>${option.note}</p>
      <dl>
        <div><dt>Margin/porsi</dt><dd>${rupiah.format(option.margin)} (${option.marginPercent.toFixed(1).replace(".", ",")}%)</dd></div>
        <div><dt>Laba bersih harian</dt><dd>${option.dailyNet === null ? "Isi perkiraan terjual dulu" : rupiah.format(option.dailyNet)}</dd></div>
        <div><dt>Titik impas</dt><dd>${option.breakEven === null ? "Tidak tercapai" : `${option.breakEven} porsi/hari`}</dd></div>
      </dl>
      <button type="button" class="${option.key === "ideal" ? "" : "ghost"}" data-apply-price="${option.price}">Pakai harga ${option.label}</button>
    </article>
  `).join("");
}

function calculate() {
  const result = computeMenu(state);
  setText("#resultMenuName", state.menuName || "menu");
  setText("#hppResult", rupiah.format(result.hpp));
  setText("#ingredientSubtotal", rupiah.format(result.ingredientSubtotal));
  setText("#wasteResult", rupiah.format(result.waste));
  setText("#marginResult", rupiah.format(result.margin));
  setText("#marginPercentResult", `${result.marginPercent.toFixed(1).replace(".", ",")}%`);
  setText("#recommendedPrice", result.hpp ? rupiah.format(result.recommended) : "Isi harga bahan dulu");
  setText("#dailyGross", rupiah.format(result.dailyGross));
  setText("#dailyNet", rupiah.format(result.dailyNet));
  setText("#breakEven", result.breakEven === null ? "Tidak tercapai" : `${result.breakEven} porsi/hari`);

  const status = document.querySelector("#marginStatus");
  status.className = "status";
  if (!result.hpp) {
    status.classList.add("warn");
    status.textContent = "HPP masih Rp0 karena harga kemasan bahan belum diisi, jadi margin dan rekomendasi harga belum bisa dinilai.";
  } else if (result.margin <= 0) {
    status.classList.add("bad");
    status.textContent = "Harga jual belum menutup HPP. Naikkan harga atau turunkan biaya bahan.";
  } else if (result.marginPercent < 40) {
    status.classList.add("warn");
    status.textContent = "Margin masih tipis untuk cafe. Cek lagi harga bahan dan harga jualnya.";
  } else if (result.marginPercent < 60) {
    status.classList.add("good");
    status.textContent = "Margin sudah cukup sehat, selama volume penjualan dan biaya tetapnya terkendali.";
  } else {
    status.classList.add("good");
    status.textContent = "Margin kuat. Pastikan kualitas dan porsinya tetap konsisten.";
  }

  renderPricing(result);
  saveAppState();
  renderMenuTabs();
  if (typeof scheduleAutoSync === "function") scheduleAutoSync();
}

function syncFields() {
  Object.entries(fields).forEach(([key, input]) => {
    if (MONEY_FIELD_KEYS.has(key)) {
      input.value = key.startsWith("competitor") && !numberValue(state[key]) ? "" : formatMoneyValue(state[key]);
    } else {
      input.value = state[key];
    }
  });
}

Object.entries(fields).forEach(([key, input]) => {
  input.addEventListener("input", () => {
    if (key === "menuName") state[key] = input.value;
    else if (MONEY_FIELD_KEYS.has(key)) state[key] = formatMoneyInput(input);
    else state[key] = numberValue(input.value);
    calculate();
    if (key === "menuName") {
      window.clearTimeout(window.__menuAutoTimer);
      window.__menuAutoTimer = window.setTimeout(() => autoFillRecipe(false), 700);
    }
  });
});

document.querySelector("#pricingOptions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-apply-price]");
  if (!button) return;
  state.sellingPrice = numberValue(button.dataset.applyPrice);
  fields.sellingPrice.value = formatMoneyValue(state.sellingPrice);
  calculate();
});

function updateIngredientCostCell(index) {
  const row = rows.querySelector(`[data-index="${index}"]`)?.closest("tr");
  const cost = row?.querySelector(".cost");
  if (cost) {
    const pack = packBaseSize(state.ingredients[index]);
    cost.textContent = pack.compatible ? rupiah.format(ingredientCost(state.ingredients[index])) : "Cek satuan";
    cost.classList.toggle("unit-warning", !pack.compatible);
    cost.title = pack.message;
  }
}

function updateMasterRowFromIngredient(ingredient) {
  const index = appState.masterIngredients.findIndex((master) => master.id === ingredient.masterId);
  if (index < 0) { renderMaster(); return; }
  const master = appState.masterIngredients[index];
  const row = masterRows.querySelector(`[data-master-index="${index}"]`)?.closest("tr");
  if (!row) { renderMaster(); return; }
  const set = (key, value) => { const el = row.querySelector(`[data-master-key="${key}"]`); if (el && document.activeElement !== el) el.value = value; };
  set("name", master.name); set("unit", master.unit); set("packSize", master.packSize); set("packUnit", master.packUnit); set("packContentSize", master.packContentSize); set("packContentUnit", master.packContentUnit);
  set("packPrice", formatMoneyValue(master.packPrice));
  set("mode", master.useBudomari ? "budomari" : "non-budomari");
  set("budomari", master.budomari ?? 100);
  const budomariInput = row.querySelector('[data-master-key="budomari"]');
  if (budomariInput) budomariInput.disabled = !master.useBudomari;
  const updated = row.querySelector(".updated-at");
  if (updated && master.updatedAt) updated.textContent = new Date(master.updatedAt).toLocaleDateString("id-ID");
}

rows.addEventListener("input", (event) => {
  const input = event.target.closest("[data-index][data-key]");
  if (!input) return;
  const index = Number(input.dataset.index);
  const ingredient = state.ingredients[index];
  if (!ingredient) return;
  const key = input.dataset.key;
  state.autoRecipeKey = null;
  if (key === "name") ingredient.masterId = null;
  if (key === "unit") {
    changeBaseUnit(ingredient, input.value);
  } else if (key === "packUnit") {
    changePackUnit(ingredient, input.value);
  } else if (key === "packContentUnit") {
    ingredient.packContentUnit = normalizeBaseUnit(input.value);
  } else if (key === "mode") {
    ingredient.useBudomari = input.value === "budomari";
    const budomariInput = input.closest("tr")?.querySelector('[data-key="budomari"]');
    if (budomariInput) budomariInput.disabled = !ingredient.useBudomari;
  } else if (key === "used") {
    ingredient.usedText = input.value;
    const parsed = parseQuantity(input.value);
    ingredient.usedInvalid = parsed === null;
    input.classList.toggle("invalid-input", ingredient.usedInvalid);
    input.setAttribute("aria-invalid", ingredient.usedInvalid ? "true" : "false");
    if (parsed !== null) ingredient.used = parsed;
  } else if (key === "packPrice") {
    ingredient.packPrice = formatMoneyInput(input);
  } else {
    ingredient[key] = key === "name" ? input.value : numberValue(input.value);
  }
  if (key !== "used") {
    syncIngredientToMaster(ingredient);
    updateMasterRowFromIngredient(ingredient);
  }
  if (["unit", "packUnit", "packContentUnit"].includes(key)) {
    renderIngredients();
    renderMaster();
  } else {
    updateIngredientCostCell(index);
  }
  calculate();
});

rows.addEventListener("focusout", (event) => {
  const input = event.target.closest('[data-index][data-key="packPrice"]');
  if (!input) return;
  const ingredient = state.ingredients[Number(input.dataset.index)];
  if (ingredient) input.value = formatMoneyValue(ingredient.packPrice);
});

rows.addEventListener("focusout", (event) => {
  const input = event.target.closest('[data-index][data-key="used"]');
  if (!input) return;
  const ingredient = state.ingredients[Number(input.dataset.index)];
  if (!ingredient) return;
  const parsed = parseQuantity(input.value);
  if (parsed === null) {
    delete ingredient.usedText;
    ingredient.usedInvalid = false;
    renderIngredients();
    calculate();
  } else {
    ingredient.used = parsed;
    ingredient.usedText = input.value.trim();
    ingredient.usedInvalid = false;
    input.classList.remove("invalid-input");
    input.setAttribute("aria-invalid", "false");
    calculate();
  }
});

rows.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-remove]");
  if (!button) return;
  state.ingredients.splice(Number(button.dataset.remove), 1);
  renderIngredients();
  calculate();
});

document.querySelector("#autoRecipeButton").addEventListener("click", () => {
  autoFillRecipe(true);
});

document.querySelector("#addIngredientButton").addEventListener("click", () => {
  const ingredient = { name: "Bahan baru", used: 1, unit: "gr", packSize: 1, packUnit: "kg", packContentSize: 1000, packContentUnit: "gr", packPrice: 0, budomari: 100, useBudomari: false, masterId: null };
  syncIngredientToMaster(ingredient);
  state.ingredients.push(ingredient);
  renderIngredients();
  renderMaster();
  calculate();
});

document.querySelector("#resetButton").addEventListener("click", () => {
  const activeId = state.id;
  Object.assign(state, structuredClone(exampleState), { id: activeId, autoRecipeKey: null });
  state.ingredients.forEach((ingredient) => {
    const master = findMasterByName(ingredient.name);
    if (master) {
      ingredient.masterId = master.id;
      copyPackFields(ingredient, master);
      ingredient.packPrice = master.packPrice;
      ingredient.budomari = master.budomari;
      ingredient.useBudomari = master.useBudomari;
    } else {
      syncIngredientToMaster(ingredient);
    }
  });
  syncFields();
  renderIngredients();
  renderMaster();
  calculate();
});


function switchMenu(menuId) {
  const menu = appState.menus.find((item) => item.id === menuId);
  if (!menu) return;
  state = menu;
  appState.activeMenuId = menu.id;
  syncFields();
  renderIngredients();
  renderMaster();
  calculate();
  updateRecipeStatus(`Menu aktif: ${state.menuName || "Menu tanpa nama"}. Ketik nama menu lain untuk mengganti bahan otomatis, atau klik menu di daftar untuk berpindah.`);
}

document.querySelector("#menuTabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-menu-id]");
  if (button) switchMenu(button.dataset.menuId);
});

document.querySelector("#newMenuButton").addEventListener("click", () => {
  const menu = normalizeMenu({
    id: uid("menu"),
    menuName: "Menu baru",
    sellingPrice: 0,
    targetMargin: 60,
    otherCost: 0,
    wastePercent: 0,
    fixedDailyCost: state.fixedDailyCost,
    portionsPerDay: state.portionsPerDay,
    autoRecipeKey: null,
    ingredients: [{ name: "Bahan baru", used: 1, unit: "gr", packSize: 1, packUnit: "kg", packContentSize: 1000, packContentUnit: "gr", packPrice: 0, budomari: 100, useBudomari: false, masterId: null }]
  });
  appState.menus.push(menu);
  switchMenu(menu.id);
  document.querySelector("#menuName").focus();
  document.querySelector("#menuName").select();
});

document.querySelector("#duplicateMenuButton").addEventListener("click", () => {
  const menu = structuredClone(state);
  menu.id = uid("menu");
  menu.menuName = `${state.menuName || "Menu"} copy`;
  appState.menus.push(menu);
  switchMenu(menu.id);
});

document.querySelector("#deleteMenuButton").addEventListener("click", () => {
  if (appState.menus.length <= 1) {
    window.alert("Minimal harus ada satu menu.");
    return;
  }
  if (!window.confirm(`Hapus menu "${state.menuName}"? Master bahan tidak ikut terhapus.`)) return;
  appState.menus = appState.menus.filter((menu) => menu.id !== state.id);
  switchMenu(appState.menus[0].id);
});

document.querySelector("#addMasterButton").addEventListener("click", () => {
  appState.masterIngredients.push({
    id: uid("bahan"),
    name: "Bahan master baru",
    unit: "gr",
    packSize: 1,
    packUnit: "kg",
    packContentSize: 1000,
    packContentUnit: "gr",
    packPrice: 0,
    budomari: 100,
    useBudomari: false,
    updatedAt: new Date().toISOString()
  });
  renderMaster();
  saveAppState();
});

const masterRows = document.querySelector("#masterRows");
function updateIngredientRowsFromMaster(master) {
  state.ingredients.forEach((ingredient, index) => {
    if (ingredient.masterId !== master.id) return;
    const row = rows.querySelector(`[data-index="${index}"]`)?.closest("tr");
    if (!row) return;
    const set = (key, value) => { const el = row.querySelector(`[data-key="${key}"]`); if (el && document.activeElement !== el) el.value = value; };
    set("name", ingredient.name); set("unit", ingredient.unit); set("packSize", ingredient.packSize); set("packUnit", ingredient.packUnit); set("packContentSize", ingredient.packContentSize); set("packContentUnit", ingredient.packContentUnit);
    set("packPrice", formatMoneyValue(ingredient.packPrice));
    set("mode", ingredient.useBudomari ? "budomari" : "non-budomari");
    set("budomari", ingredient.budomari ?? 100);
    const budomariInput = row.querySelector('[data-key="budomari"]');
    if (budomariInput) budomariInput.disabled = !ingredient.useBudomari;
    updateIngredientCostCell(index);
  });
}

masterRows.addEventListener("input", (event) => {
  const input = event.target.closest("[data-master-index][data-master-key]");
  if (!input) return;
  const master = appState.masterIngredients[Number(input.dataset.masterIndex)];
  if (!master) return;
  const key = input.dataset.masterKey;
  if (key === "unit") {
    changeBaseUnit(master, input.value);
  } else if (key === "packUnit") {
    changePackUnit(master, input.value);
  } else if (key === "packContentUnit") {
    master.packContentUnit = normalizeBaseUnit(input.value);
  } else if (key === "mode") {
    master.useBudomari = input.value === "budomari";
    const budomariInput = input.closest("tr")?.querySelector('[data-master-key="budomari"]');
    if (budomariInput) budomariInput.disabled = !master.useBudomari;
  } else if (key === "name") master[key] = input.value;
  else if (key === "packPrice") master.packPrice = formatMoneyInput(input);
  else master[key] = numberValue(input.value);
  master.updatedAt = new Date().toISOString();
  applyMasterToIngredients(master);
  if (["unit", "packUnit", "packContentUnit"].includes(key)) {
    renderIngredients();
    renderMaster();
  } else {
    updateIngredientRowsFromMaster(master);
  }
  const updated = input.closest("tr")?.querySelector(".updated-at");
  if (updated) updated.textContent = new Date(master.updatedAt).toLocaleDateString("id-ID");
  calculate();
});

masterRows.addEventListener("focusout", (event) => {
  const input = event.target.closest('[data-master-index][data-master-key="packPrice"]');
  if (!input) return;
  const master = appState.masterIngredients[Number(input.dataset.masterIndex)];
  if (master) input.value = formatMoneyValue(master.packPrice);
});

masterRows.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-master]");
  if (!button) return;
  const [removed] = appState.masterIngredients.splice(Number(button.dataset.removeMaster), 1);
  appState.menus.forEach((menu) => menu.ingredients.forEach((ingredient) => {
    if (ingredient.masterId === removed.id) ingredient.masterId = null;
  }));
  renderMaster();
  saveAppState();
});

document.querySelector("#exportButton").addEventListener("click", () => {
  saveAppState();
  const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "kalkulator-hpp-cafe-backup.json";
  link.click();
  URL.revokeObjectURL(url);
});

const importFile = document.querySelector("#importFile");
document.querySelector("#importButton").addEventListener("click", () => importFile.click());
importFile.addEventListener("change", async () => {
  const file = importFile.files[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported.menus) || !imported.menus.length) throw new Error("Format backup tidak valid");
    imported.menus = imported.menus.map(normalizeMenu);
    imported.masterIngredients = Array.isArray(imported.masterIngredients) ? imported.masterIngredients.map(normalizeMaster) : buildMasterFromMenus(imported.menus);
    imported.activeMenuId = imported.menus.some((menu) => menu.id === imported.activeMenuId) ? imported.activeMenuId : imported.menus[0].id;
    appState = imported;
    state = appState.menus.find((menu) => menu.id === appState.activeMenuId);
    syncFields();
    renderIngredients();
    renderMaster();
    calculate();
    window.alert("Backup berhasil diimport.");
  } catch {
    window.alert("File backup tidak bisa dibaca. Pastikan file JSON hasil export dari kalkulator ini.");
  } finally {
    importFile.value = "";
  }
});


document.querySelector("#clearAllButton").addEventListener("click", () => {
  const confirmed = window.confirm(
    "Kosongkan semua data kalkulator di browser ini?\n\n" +
    "Semua menu, bahan per porsi, master bahan, harga kompetitor, dan data simulasi menu akan dihapus dan kalkulator mulai dari nol.\n\n" +
    "Sebaiknya klik Export backup dulu kalau data ini masih mungkin diperlukan.\n\n" +
    "Pengaturan sync Google Sheets (URL dan token) tidak ikut terhapus. Spreadsheet juga tidak ikut dikosongkan oleh tombol ini."
  );
  if (!confirmed) return;

  suppressAutoSync = true;
  try {
    window.clearTimeout(autoSyncTimer);
    window.clearTimeout(window.__menuAutoTimer);
    appState = emptyAppState();
    state = appState.menus[0];
    localStorage.removeItem(STORAGE_KEY);
    saveAppState();
    syncFields();
    renderIngredients();
    renderMaster();
    calculate();
    setSyncStatus("Data kalkulator di browser ini sudah dikosongkan. Spreadsheet tidak ikut dikosongkan, dan pengosongan ini tidak dikirim otomatis ke spreadsheet.");
  } finally {
    suppressAutoSync = false;
  }
});

const SYNC_SETTINGS_KEY = "kalkulator-hpp-cafe-sync-settings-v1";
const syncEndpointInput = document.querySelector("#syncEndpoint");
const syncTokenInput = document.querySelector("#syncToken");
const syncStatus = document.querySelector("#syncStatus");
const syncStatusBottom = document.querySelector("#syncStatusBottom");
const autoSyncToggle = document.querySelector("#autoSyncToggle");
let autoSyncTimer = null;
let syncInProgress = false;
let calculatorReady = false;

function setSyncStatus(message) {
  syncStatus.textContent = message;
  if (syncStatusBottom) syncStatusBottom.textContent = message;
}

function loadSyncSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SYNC_SETTINGS_KEY)) || {};
    syncEndpointInput.value = saved.endpoint || "";
    syncTokenInput.value = saved.token || "";
    autoSyncToggle.checked = Boolean(saved.autoSync);
    if (saved.lastSyncedAt) {
      setSyncStatus(`Terakhir sinkron: ${new Date(saved.lastSyncedAt).toLocaleString("id-ID")}.`);
    }
  } catch {}
}

function saveSyncSettings(extra = {}) {
  const current = (() => {
    try { return JSON.parse(localStorage.getItem(SYNC_SETTINGS_KEY)) || {}; } catch { return {}; }
  })();
  localStorage.setItem(SYNC_SETTINGS_KEY, JSON.stringify({
    ...current,
    endpoint: syncEndpointInput.value.trim(),
    token: syncTokenInput.value.trim(),
    autoSync: autoSyncToggle.checked,
    ...extra
  }));
}

function effectiveUnitPrice(master) {
  const pack = packBaseSize(master);
  const budomari = master.useBudomari ? Math.min(numberValue(master.budomari ?? 100), 100) : 100;
  if (!pack.compatible || !pack.size || !budomari) return 0;
  return numberValue(master.packPrice) / (pack.size * budomari / 100);
}

function buildSyncPayload() {
  const masters = appState.masterIngredients.map((master) => ({
    name: master.name,
    unit: normalizeBaseUnit(master.unit),
    unitPrice: effectiveUnitPrice(master),
    packSize: packBaseSize(master).size,
    packLabel: packLabel(master),
    packUnit: master.packUnit,
    packContentSize: master.packContentSize,
    packContentUnit: master.packContentUnit,
    packPrice: master.packPrice,
    budomari: master.budomari ?? 100,
    useBudomari: Boolean(master.useBudomari)
  }));
  const menus = appState.menus.map((menu) => {
    const result = computeMenu(menu);
    return {
      name: menu.menuName,
      sellingPrice: numberValue(menu.sellingPrice),
      ingredients: menu.ingredients.map((ingredient) => ({
        name: ingredient.name,
        used: quantityValue(ingredient.used),
        unit: normalizeBaseUnit(ingredient.unit)
      })),
      wasteCost: result.waste,
      otherCost: numberValue(menu.otherCost)
    };
  });
  menus.forEach((menu) => {
    if (menu.wasteCost > 0) {
      const name = `Cadangan waste - ${menu.name}`;
      masters.push({ name, unit: "pcs", unitPrice: menu.wasteCost, packSize: 1, packPrice: menu.wasteCost, budomari: 100, useBudomari: false });
      menu.ingredients.push({ name, used: 1, unit: "pcs" });
    }
    if (menu.otherCost > 0) {
      const name = `Biaya lain - ${menu.name}`;
      masters.push({ name, unit: "pcs", unitPrice: menu.otherCost, packSize: 1, packPrice: menu.otherCost, budomari: 100, useBudomari: false });
      menu.ingredients.push({ name, used: 1, unit: "pcs" });
    }
  });
  return { action: "sync", token: syncTokenInput.value.trim(), masterIngredients: masters, menus };
}

async function postToAppsScript(payload) {
  const endpoint = syncEndpointInput.value.trim();
  if (!endpoint || !payload.token) throw new Error("URL Web App dan token sinkron wajib diisi.");
  saveSyncSettings();
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  const text = await response.text();
  let data;
  try { data = JSON.parse(text); } catch { throw new Error("Respons Apps Script tidak bisa dibaca. Cek URL deployment dan izin aksesnya."); }
  if (!response.ok || !data.ok) throw new Error(data.error || "Sinkronisasi gagal.");
  return data;
}

async function syncToGoogleSheets() {
  if (syncInProgress) return;
  syncInProgress = true;
  const buttons = [document.querySelector("#syncSheetsButton"), document.querySelector("#syncSheetsButtonBottom")];
  buttons.forEach((button) => { if (button) button.disabled = true; });
  setSyncStatus("Mengirim master bahan, resep, dan menu ke Google Sheets...");
  try {
    const data = await postToAppsScript(buildSyncPayload());
    const lastSyncedAt = new Date().toISOString();
    saveSyncSettings({ lastSyncedAt });
    setSyncStatus(`Berhasil input ke spreadsheet: ${data.menuCount} menu, ${data.recipeCount} baris resep, dan ${data.masterCount} master bahan pada ${new Date(lastSyncedAt).toLocaleString("id-ID")}.`);
  } catch (error) {
    setSyncStatus(`Gagal input ke spreadsheet: ${error.message}`);
  } finally {
    syncInProgress = false;
    buttons.forEach((button) => { if (button) button.disabled = false; });
  }
}

function scheduleAutoSync() {
  if (suppressAutoSync || !calculatorReady || !autoSyncToggle.checked || !syncEndpointInput.value.trim() || !syncTokenInput.value.trim()) return;
  window.clearTimeout(autoSyncTimer);
  setSyncStatus("Ada perubahan. Sinkron otomatis sebentar lagi...");
  autoSyncTimer = window.setTimeout(syncToGoogleSheets, 2500);
}

document.querySelector("#syncSheetsButton").addEventListener("click", syncToGoogleSheets);
document.querySelector("#syncSheetsButtonBottom").addEventListener("click", syncToGoogleSheets);
autoSyncToggle.addEventListener("change", () => {
  saveSyncSettings();
  if (autoSyncToggle.checked) scheduleAutoSync();
  else setSyncStatus("Sinkron otomatis mati. Klik Input ke Spreadsheet setelah selesai input.");
});

document.querySelector("#pullPricesButton").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  button.disabled = true;
  setSyncStatus("Mengambil harga master bahan dari Google Sheets...");
  try {
    const data = await postToAppsScript({ action: "pullPrices", token: syncTokenInput.value.trim() });
    let updated = 0;
    (data.masterIngredients || []).forEach((remote) => {
      const master = findMasterByName(remote.name);
      if (!master) return;
      const pack = packBaseSize(master);
      const budomari = master.useBudomari ? Math.min(numberValue(master.budomari ?? 100), 100) : 100;
      if (!pack.compatible || !pack.size || !budomari) return;
      master.packPrice = numberValue(remote.unitPrice) * pack.size * budomari / 100;
      master.updatedAt = new Date().toISOString();
      applyMasterToIngredients(master);
      updated += 1;
    });
    renderIngredients();
    renderMaster();
    calculate();
    setSyncStatus(`Harga ${updated} bahan berhasil diperbarui dari Google Sheets.`);
  } catch (error) {
    setSyncStatus(`Gagal mengambil harga: ${error.message}`);
  } finally {
    button.disabled = false;
  }
});

[syncEndpointInput, syncTokenInput].forEach((input) => input.addEventListener("input", () => saveSyncSettings()));
loadSyncSettings();


syncFields();
renderIngredients();
renderMaster();
calculate();
calculatorReady = true;
