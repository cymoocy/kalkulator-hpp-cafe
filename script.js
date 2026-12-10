const STORAGE_KEY = "kalkulator-hpp-cafe-v1";

const exampleState = {
  menuName: "Kopi Susu",
  sellingPrice: 18000,
  targetMargin: 60,
  otherCost: 0,
  wastePercent: 0,
  fixedDailyCost: 300000,
  portionsPerDay: 50,
  ingredients: [
    { name: "Biji kopi", used: 18, unit: "gram", packSize: 1000, packPrice: 180000, budomari: 100, useBudomari: false },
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
      ["Spaghetti kering", 100, "gram", 500, 100],
      ["Daging sapi cincang", 60, "gram", 1000, 90],
      ["Saus tomat", 80, "gram", 1000, 100],
      ["Bawang bombay", 20, "gram", 1000, 85],
      ["Bawang putih", 5, "gram", 1000, 85],
      ["Minyak zaitun/minyak goreng", 10, "ml", 1000, 100],
      ["Garam", 2, "gram", 1000, 100],
      ["Lada hitam bubuk", 1, "gram", 100, 100],
      ["Gula pasir", 3, "gram", 1000, 100],
      ["Oregano kering", 1, "gram", 100, 100],
      ["Keju parmesan parut", 10, "gram", 1000, 100],
      ["Parsley cincang", 2, "gram", 1000, 85]
    ]
  },
  {
    key: "spaghetti-aglio-e-olio",
    name: "Spaghetti Aglio e Olio",
    aliases: ["spaghetti aglio e olio", "aglio e olio", "spageti aglio"],
    ingredients: [
      ["Spaghetti kering", 100, "gram", 500, 100],
      ["Bawang putih", 10, "gram", 1000, 85],
      ["Minyak zaitun", 25, "ml", 1000, 100],
      ["Cabai kering/chili flakes", 2, "gram", 100, 100],
      ["Parsley cincang", 3, "gram", 1000, 85],
      ["Garam", 2, "gram", 1000, 100],
      ["Lada hitam bubuk", 1, "gram", 100, 100],
      ["Keju parmesan parut", 8, "gram", 1000, 100]
    ]
  },
  {
    key: "spaghetti-carbonara",
    name: "Spaghetti Carbonara",
    aliases: ["spaghetti carbonara", "carbonara", "spageti carbonara"],
    ingredients: [
      ["Spaghetti kering", 100, "gram", 500, 100],
      ["Smoked beef/bacon sapi", 40, "gram", 1000, 95],
      ["Telur", 1, "pcs", 30, 100],
      ["Susu cair/krim masak", 60, "ml", 1000, 100],
      ["Keju parmesan parut", 15, "gram", 1000, 100],
      ["Bawang putih", 5, "gram", 1000, 85],
      ["Mentega", 10, "gram", 1000, 100],
      ["Garam", 1, "gram", 1000, 100],
      ["Lada hitam bubuk", 2, "gram", 100, 100],
      ["Parsley cincang", 2, "gram", 1000, 85]
    ]
  },
  {
    key: "kopi-susu",
    name: "Kopi Susu",
    aliases: ["kopi susu", "es kopi susu", "kopi susu gula aren"],
    ingredients: [
      ["Biji kopi", 18, "gram", 1000, 100],
      ["Susu segar", 120, "ml", 1000, 100],
      ["Gula aren cair", 20, "ml", 1000, 100],
      ["Es batu", 80, "gram", 1000, 100],
      ["Cup + tutup", 1, "pcs", 1, 100],
      ["Sedotan", 1, "pcs", 1, 100]
    ]
  },
  {
    key: "matcha-latte",
    name: "Matcha Latte",
    aliases: ["matcha latte", "es matcha", "matcha"],
    ingredients: [
      ["Bubuk matcha", 5, "gram", 1000, 100],
      ["Susu segar", 150, "ml", 1000, 100],
      ["Sirup gula", 15, "ml", 1000, 100],
      ["Es batu", 80, "gram", 1000, 100],
      ["Cup + tutup", 1, "pcs", 1, 100],
      ["Sedotan", 1, "pcs", 1, 100]
    ]
  },
  {
    key: "nasi-goreng",
    name: "Nasi Goreng",
    aliases: ["nasi goreng", "nasgor"],
    ingredients: [
      ["Nasi putih matang", 200, "gram", 1000, 100],
      ["Telur", 1, "pcs", 30, 100],
      ["Ayam fillet", 50, "gram", 1000, 90],
      ["Bawang merah", 10, "gram", 1000, 85],
      ["Bawang putih", 5, "gram", 1000, 85],
      ["Cabai merah", 5, "gram", 1000, 85],
      ["Kecap manis", 15, "ml", 1000, 100],
      ["Saus tiram", 5, "ml", 1000, 100],
      ["Minyak goreng", 15, "ml", 1000, 100],
      ["Garam", 2, "gram", 1000, 100],
      ["Merica bubuk", 1, "gram", 100, 100],
      ["Daun bawang", 5, "gram", 1000, 85],
      ["Kerupuk", 15, "gram", 1000, 100]
    ]
  },
  {
    key: "ayam-geprek",
    name: "Ayam Geprek",
    aliases: ["ayam geprek", "geprek"],
    ingredients: [
      ["Ayam potong", 120, "gram", 1000, 75],
      ["Tepung terigu", 40, "gram", 1000, 100],
      ["Tepung maizena", 10, "gram", 1000, 100],
      ["Telur", 0.5, "pcs", 30, 100],
      ["Cabai rawit", 15, "gram", 1000, 90],
      ["Bawang putih", 5, "gram", 1000, 85],
      ["Minyak goreng", 30, "ml", 1000, 100],
      ["Garam", 2, "gram", 1000, 100],
      ["Merica bubuk", 1, "gram", 100, 100],
      ["Kaldu bubuk", 2, "gram", 1000, 100],
      ["Nasi putih matang", 150, "gram", 1000, 100],
      ["Timun", 20, "gram", 1000, 85]
    ]
  },
  {
    key: "burger-sapi",
    name: "Burger Sapi",
    aliases: ["burger sapi", "beef burger", "burger"],
    ingredients: [
      ["Roti burger", 1, "pcs", 1, 100],
      ["Patty daging sapi", 100, "gram", 1000, 90],
      ["Keju slice", 1, "pcs", 1, 100],
      ["Selada", 15, "gram", 1000, 80],
      ["Tomat", 20, "gram", 1000, 90],
      ["Bawang bombay", 10, "gram", 1000, 85],
      ["Saus tomat", 10, "gram", 1000, 100],
      ["Mayones", 10, "gram", 1000, 100],
      ["Mentega", 5, "gram", 1000, 100],
      ["Garam", 1, "gram", 1000, 100],
      ["Lada hitam bubuk", 1, "gram", 100, 100]
    ]
  },
  {
    key: "mie-goreng",
    name: "Mie Goreng",
    aliases: ["mie goreng", "mi goreng"],
    ingredients: [
      ["Mie telur kering", 100, "gram", 1000, 100],
      ["Telur", 1, "pcs", 30, 100],
      ["Ayam fillet", 50, "gram", 1000, 90],
      ["Kol", 30, "gram", 1000, 85],
      ["Wortel", 20, "gram", 1000, 85],
      ["Bawang merah", 10, "gram", 1000, 85],
      ["Bawang putih", 5, "gram", 1000, 85],
      ["Kecap manis", 15, "ml", 1000, 100],
      ["Saus tiram", 5, "ml", 1000, 100],
      ["Minyak goreng", 15, "ml", 1000, 100],
      ["Garam", 2, "gram", 1000, 100],
      ["Merica bubuk", 1, "gram", 100, 100],
      ["Daun bawang", 5, "gram", 1000, 85]
    ]
  },
  {
    key: "kentang-goreng",
    name: "Kentang Goreng",
    aliases: ["kentang goreng", "french fries", "fries"],
    ingredients: [
      ["Kentang frozen", 150, "gram", 1000, 100],
      ["Minyak goreng", 25, "ml", 1000, 100],
      ["Garam", 2, "gram", 1000, 100],
      ["Saus tomat", 20, "gram", 1000, 100],
      ["Mayones", 15, "gram", 1000, 100],
      ["Kemasan kertas/box", 1, "pcs", 1, 100]
    ]
  },
  {
    key: "chicken-katsu",
    name: "Chicken Katsu",
    aliases: ["chicken katsu", "katsu ayam", "katsu"],
    ingredients: [
      ["Ayam fillet dada", 120, "gram", 1000, 90],
      ["Tepung terigu", 25, "gram", 1000, 100],
      ["Telur", 0.5, "pcs", 30, 100],
      ["Tepung panir", 35, "gram", 1000, 100],
      ["Minyak goreng", 30, "ml", 1000, 100],
      ["Garam", 2, "gram", 1000, 100],
      ["Merica bubuk", 1, "gram", 100, 100],
      ["Bawang putih bubuk", 2, "gram", 100, 100],
      ["Saus katsu/saus tomat", 25, "gram", 1000, 100],
      ["Kol iris", 40, "gram", 1000, 85],
      ["Nasi putih matang", 150, "gram", 1000, 100]
    ]
  }
];

recipeTemplates.push(
  { key:"pizza", name:"Pizza", aliases:["pizza"], ingredients:[["Adonan pizza",180,"gram",1000,100],["Saus tomat pizza",60,"gram",1000,100],["Keju mozzarella",80,"gram",1000,100],["Pepperoni/smoked beef",40,"gram",1000,95],["Paprika",25,"gram",1000,85],["Bawang bombay",20,"gram",1000,85],["Jamur champignon",30,"gram",1000,90],["Oregano kering",1,"gram",100,100],["Minyak zaitun",10,"ml",1000,100],["Box pizza",1,"pcs",1,100]] },
  { key:"steak-sapi", name:"Steak Sapi", aliases:["steak sapi","beef steak","sirloin","tenderloin","ribeye"], ingredients:[["Daging sapi steak",180,"gram",1000,90],["Kentang",150,"gram",1000,85],["Wortel",40,"gram",1000,85],["Buncis",40,"gram",1000,85],["Mentega",15,"gram",1000,100],["Bawang putih",5,"gram",1000,85],["Saus lada hitam",40,"gram",1000,100],["Garam",2,"gram",1000,100],["Lada hitam bubuk",2,"gram",100,100],["Minyak goreng",15,"ml",1000,100]] },
  { key:"salmon", name:"Salmon Panggang", aliases:["salmon"], ingredients:[["Fillet salmon",150,"gram",1000,90],["Kentang",120,"gram",1000,85],["Brokoli",60,"gram",1000,85],["Mentega",15,"gram",1000,100],["Bawang putih",5,"gram",1000,85],["Lemon",20,"gram",1000,85],["Garam",2,"gram",1000,100],["Lada hitam bubuk",1,"gram",100,100],["Minyak zaitun",10,"ml",1000,100]] },
  { key:"fish-and-chips", name:"Fish and Chips", aliases:["fish and chips","fish chips"], ingredients:[["Fillet ikan dori",150,"gram",1000,90],["Tepung terigu",50,"gram",1000,100],["Tepung maizena",20,"gram",1000,100],["Telur",0.5,"pcs",30,100],["Kentang frozen",150,"gram",1000,100],["Minyak goreng",40,"ml",1000,100],["Garam",2,"gram",1000,100],["Merica bubuk",1,"gram",100,100],["Saus tartar/mayones",30,"gram",1000,100],["Lemon",15,"gram",1000,85]] },
  { key:"soto-ayam", name:"Soto Ayam", aliases:["soto ayam","soto"], ingredients:[["Ayam potong",100,"gram",1000,75],["Nasi putih matang",150,"gram",1000,100],["Bihun/soun",30,"gram",1000,100],["Kol",30,"gram",1000,85],["Tauge",30,"gram",1000,90],["Telur rebus",1,"pcs",30,100],["Bawang merah",10,"gram",1000,85],["Bawang putih",5,"gram",1000,85],["Kunyit",5,"gram",1000,85],["Jahe",5,"gram",1000,85],["Serai",5,"gram",1000,80],["Daun jeruk",2,"gram",100,90],["Minyak goreng",15,"ml",1000,100],["Garam",2,"gram",1000,100],["Kaldu bubuk",3,"gram",1000,100],["Jeruk nipis",10,"gram",1000,85],["Bawang goreng",5,"gram",1000,100]] },
  { key:"bakso", name:"Bakso Sapi", aliases:["bakso","baso"], ingredients:[["Bakso sapi",5,"pcs",50,100],["Mie kuning",50,"gram",1000,100],["Bihun",30,"gram",1000,100],["Tetelan/daging sapi",40,"gram",1000,85],["Sawi hijau",30,"gram",1000,85],["Bawang putih",5,"gram",1000,85],["Bawang goreng",5,"gram",1000,100],["Daun bawang",5,"gram",1000,85],["Seledri",3,"gram",1000,85],["Garam",2,"gram",1000,100],["Merica bubuk",1,"gram",100,100],["Kaldu bubuk",3,"gram",1000,100],["Saus sambal",15,"gram",1000,100],["Kecap manis",10,"ml",1000,100]] },
  { key:"sate-ayam", name:"Sate Ayam", aliases:["sate ayam","sate"], ingredients:[["Ayam fillet",120,"gram",1000,90],["Kacang tanah",40,"gram",1000,95],["Kecap manis",20,"ml",1000,100],["Bawang merah",10,"gram",1000,85],["Bawang putih",5,"gram",1000,85],["Cabai rawit",5,"gram",1000,90],["Gula merah",10,"gram",1000,100],["Garam",2,"gram",1000,100],["Minyak goreng",15,"ml",1000,100],["Lontong/nasi",150,"gram",1000,100],["Tusuk sate",10,"pcs",100,100]] },
  { key:"rendang", name:"Rendang Sapi", aliases:["rendang"], ingredients:[["Daging sapi",120,"gram",1000,90],["Santan",100,"ml",1000,100],["Cabai merah",20,"gram",1000,85],["Bawang merah",15,"gram",1000,85],["Bawang putih",8,"gram",1000,85],["Jahe",5,"gram",1000,85],["Lengkuas",8,"gram",1000,85],["Kunyit",5,"gram",1000,85],["Serai",5,"gram",1000,80],["Daun jeruk",2,"gram",100,90],["Daun kunyit",2,"gram",100,90],["Garam",2,"gram",1000,100],["Minyak goreng",15,"ml",1000,100],["Nasi putih matang",150,"gram",1000,100]] },
  { key:"ramen", name:"Ramen", aliases:["ramen"], ingredients:[["Mie ramen",120,"gram",1000,100],["Ayam fillet",60,"gram",1000,90],["Telur",1,"pcs",30,100],["Kaldu ayam",300,"ml",1000,100],["Susu cair/krim",30,"ml",1000,100],["Bawang putih",5,"gram",1000,85],["Jahe",3,"gram",1000,85],["Kecap asin",10,"ml",1000,100],["Minyak wijen",5,"ml",1000,100],["Jagung manis",30,"gram",1000,90],["Daun bawang",5,"gram",1000,85],["Nori",2,"gram",100,100],["Cabai bubuk",2,"gram",100,100]] },
  { key:"salad-caesar", name:"Salad Caesar", aliases:["salad caesar","caesar salad","salad"], ingredients:[["Selada romaine",100,"gram",1000,80],["Ayam fillet panggang",70,"gram",1000,90],["Telur rebus",1,"pcs",30,100],["Roti tawar crouton",30,"gram",1000,95],["Keju parmesan parut",10,"gram",1000,100],["Saus caesar",35,"gram",1000,100],["Tomat ceri",40,"gram",1000,90],["Mentega",5,"gram",1000,100],["Garam",1,"gram",1000,100],["Lada hitam bubuk",1,"gram",100,100]] },
  { key:"sup-jamur", name:"Sup Krim Jamur", aliases:["sup krim jamur","cream soup","sup jamur","mushroom soup"], ingredients:[["Jamur champignon",100,"gram",1000,90],["Susu cair/krim masak",150,"ml",1000,100],["Bawang bombay",25,"gram",1000,85],["Bawang putih",5,"gram",1000,85],["Mentega",15,"gram",1000,100],["Tepung terigu",10,"gram",1000,100],["Kaldu bubuk",3,"gram",1000,100],["Garam",2,"gram",1000,100],["Lada hitam bubuk",1,"gram",100,100],["Parsley cincang",2,"gram",1000,85],["Roti garlic bread",1,"pcs",1,100]] },
  { key:"sandwich", name:"Sandwich", aliases:["sandwich","roti lapis"], ingredients:[["Roti tawar",2,"lembar",20,100],["Smoked beef/ayam",50,"gram",1000,95],["Telur",1,"pcs",30,100],["Keju slice",1,"pcs",1,100],["Selada",20,"gram",1000,80],["Tomat",25,"gram",1000,90],["Mayones",15,"gram",1000,100],["Saus tomat",10,"gram",1000,100],["Mentega",8,"gram",1000,100]] },
  { key:"pancake", name:"Pancake", aliases:["pancake","panekuk"], ingredients:[["Tepung terigu",80,"gram",1000,100],["Susu cair",100,"ml",1000,100],["Telur",1,"pcs",30,100],["Gula pasir",15,"gram",1000,100],["Baking powder",3,"gram",100,100],["Mentega",15,"gram",1000,100],["Sirup maple/madu",20,"ml",1000,100],["Buah stroberi/pisang",40,"gram",1000,85]] },
  { key:"americano", name:"Americano", aliases:["americano","kopi hitam"], ingredients:[["Biji kopi",18,"gram",1000,100],["Air",180,"ml",1000,100],["Es batu",80,"gram",1000,100],["Cup + tutup",1,"pcs",1,100],["Sedotan",1,"pcs",1,100]] },
  { key:"cafe-latte", name:"Cafe Latte", aliases:["cafe latte","caffe latte","latte"], ingredients:[["Biji kopi",18,"gram",1000,100],["Susu segar",180,"ml",1000,100],["Sirup gula",10,"ml",1000,100],["Es batu",80,"gram",1000,100],["Cup + tutup",1,"pcs",1,100],["Sedotan",1,"pcs",1,100]] },
  { key:"cappuccino", name:"Cappuccino", aliases:["cappuccino","kapucino"], ingredients:[["Biji kopi",18,"gram",1000,100],["Susu segar",150,"ml",1000,100],["Bubuk cokelat",2,"gram",1000,100],["Sirup gula",10,"ml",1000,100],["Cup + tutup",1,"pcs",1,100]] },
  { key:"cokelat", name:"Es Cokelat", aliases:["es cokelat","cokelat latte","chocolate latte","coklat"], ingredients:[["Bubuk cokelat",20,"gram",1000,100],["Susu segar",180,"ml",1000,100],["Sirup gula",15,"ml",1000,100],["Es batu",80,"gram",1000,100],["Cup + tutup",1,"pcs",1,100],["Sedotan",1,"pcs",1,100]] },
  { key:"thai-tea", name:"Thai Tea", aliases:["thai tea","teh thailand"], ingredients:[["Bubuk thai tea",20,"gram",1000,100],["Susu evaporasi",60,"ml",1000,100],["Susu kental manis",25,"ml",1000,100],["Gula pasir",10,"gram",1000,100],["Es batu",100,"gram",1000,100],["Cup + tutup",1,"pcs",1,100],["Sedotan",1,"pcs",1,100]] },
  { key:"lemon-tea", name:"Lemon Tea", aliases:["lemon tea","es teh lemon"], ingredients:[["Teh celup/bubuk teh",5,"gram",1000,100],["Lemon",30,"gram",1000,85],["Sirup gula",25,"ml",1000,100],["Air",200,"ml",1000,100],["Es batu",100,"gram",1000,100],["Cup + tutup",1,"pcs",1,100],["Sedotan",1,"pcs",1,100]] }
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
    if (has("kopi", "coffee", "espresso")) add("Biji kopi", 18, "gram", 1000);
    if (has("matcha")) add("Bubuk matcha", 5, "gram", 1000);
    if (has("taro")) add("Bubuk taro", 25, "gram", 1000);
    if (has("red velvet")) add("Bubuk red velvet", 25, "gram", 1000);
    if (has("cokelat", "coklat", "chocolate")) add("Bubuk cokelat", 20, "gram", 1000);
    if (has("teh", "tea")) add("Teh", 5, "gram", 1000);
    if (has("alpukat")) add("Alpukat", 100, "gram", 1000, 70);
    if (has("mangga")) add("Mangga", 120, "gram", 1000, 70);
    if (has("stroberi", "strawberry")) add("Stroberi", 80, "gram", 1000, 90);
    if (has("pisang")) add("Pisang", 100, "gram", 1000, 70);
    if (has("lemon")) add("Lemon", 30, "gram", 1000, 85);
    if (has("susu", "latte", "matcha", "taro", "red velvet", "cokelat", "coklat", "milkshake", "smoothie")) add("Susu segar", 150, "ml", 1000);
    if (has("yakult")) add("Yakult", 1, "botol", 1);
    if (has("soda")) add("Air soda", 180, "ml", 1000);
    if (!ingredients.length) add("Bahan utama minuman", 30, "gram", 1000);
    add("Sirup gula", 15, "ml", 1000);
    add("Air", 100, "ml", 1000);
    add("Es batu", 90, "gram", 1000);
    add("Cup + tutup", 1, "pcs", 1);
    add("Sedotan", 1, "pcs", 1);
  } else if (isDessert) {
    add("Tepung terigu", 70, "gram", 1000);
    add("Telur", 1, "pcs", 30);
    add("Gula pasir", 35, "gram", 1000);
    add("Mentega/margarin", 35, "gram", 1000);
    add("Susu cair", 50, "ml", 1000);
    if (has("cokelat", "coklat", "brownies")) add("Bubuk cokelat/cokelat batang", 35, "gram", 1000);
    if (has("keju", "cheesecake")) add("Cream cheese/keju", 60, "gram", 1000);
    if (has("pisang")) add("Pisang", 100, "gram", 1000, 70);
    if (has("stroberi", "strawberry")) add("Stroberi", 50, "gram", 1000, 90);
    add("Baking powder", 3, "gram", 100);
    add("Vanila", 1, "ml", 100);
    add("Kemasan dessert", 1, "pcs", 1);
  } else {
    if (has("nasi", "rice bowl", "ricebowl")) add("Nasi putih matang", 180, "gram", 1000);
    if (has("mie", "mi ", "noodle", "kwetiau", "bihun")) add(has("kwetiau") ? "Kwetiau" : has("bihun") ? "Bihun" : "Mie", 120, "gram", 1000);
    if (has("pasta", "spaghetti", "spageti", "fettuccine", "penne", "macaroni", "makaroni")) add("Pasta kering", 100, "gram", 500);
    if (has("roti", "toast", "burger", "sandwich")) add("Roti", 1, "pcs", 1);
    if (has("kentang")) add("Kentang", 150, "gram", 1000, 85);
    if (has("ayam", "chicken")) add("Ayam", 120, "gram", 1000, 85);
    if (has("sapi", "beef", "daging")) add("Daging sapi", 110, "gram", 1000, 90);
    if (has("kambing")) add("Daging kambing", 120, "gram", 1000, 85);
    if (has("ikan", "dori", "tuna", "salmon", "lele", "nila", "gurame")) add("Ikan", 140, "gram", 1000, 85);
    if (has("udang", "shrimp")) add("Udang", 100, "gram", 1000, 70);
    if (has("cumi")) add("Cumi", 110, "gram", 1000, 80);
    if (has("telur", "omelet", "omelette")) add("Telur", 2, "pcs", 30);
    if (has("tahu")) add("Tahu", 100, "gram", 1000, 95);
    if (has("tempe")) add("Tempe", 100, "gram", 1000, 95);
    if (has("jamur", "mushroom")) add("Jamur", 70, "gram", 1000, 90);
    if (has("keju", "cheese", "mozzarella")) add("Keju", 35, "gram", 1000);
    if (!ingredients.length) add("Bahan utama sesuai menu", 120, "gram", 1000, 90);

    if (has("sambal", "geprek", "balado", "pedas", "rica", "dabu")) {
      add("Cabai merah/rawit", 20, "gram", 1000, 90);
      add("Tomat", 30, "gram", 1000, 90);
    }
    if (has("teriyaki")) { add("Saus teriyaki", 30, "ml", 1000); add("Bawang bombay", 25, "gram", 1000, 85); add("Wijen", 2, "gram", 100); }
    if (has("bbq", "barbeque", "barbecue")) add("Saus BBQ", 35, "gram", 1000);
    if (has("lada hitam", "blackpepper", "black pepper")) { add("Saus lada hitam", 35, "gram", 1000); add("Paprika", 25, "gram", 1000, 85); }
    if (has("saus padang", "padang")) { add("Saus tomat", 35, "gram", 1000); add("Saus sambal", 25, "gram", 1000); add("Jagung manis", 40, "gram", 1000, 90); }
    if (has("kari", "curry")) { add("Bumbu kari", 20, "gram", 1000); add("Santan/susu cair", 80, "ml", 1000); add("Kentang", 60, "gram", 1000, 85); }
    if (has("madu", "honey")) add("Madu", 20, "ml", 1000);
    if (has("kecap")) add("Kecap manis", 20, "ml", 1000);
    if (has("mentega", "butter")) add("Mentega", 20, "gram", 1000);
    if (has("tomat", "bolognese")) add("Saus tomat", 60, "gram", 1000);
    if (has("krim", "creamy", "carbonara", "alfredo")) { add("Susu cair/krim masak", 80, "ml", 1000); add("Keju parmesan parut", 12, "gram", 1000); }
    if (has("asam manis", "sweet sour")) { add("Saus tomat", 35, "gram", 1000); add("Nanas", 35, "gram", 1000, 70); add("Paprika", 25, "gram", 1000, 85); }
    if (has("tepung", "crispy", "katsu", "goreng tepung")) { add("Tepung terigu", 40, "gram", 1000); add("Tepung maizena/panir", 25, "gram", 1000); add("Telur", 0.5, "pcs", 30); }

    add("Bawang merah", 12, "gram", 1000, 85);
    add("Bawang putih", 6, "gram", 1000, 85);
    add("Minyak goreng", 20, "ml", 1000);
    add("Garam", 2, "gram", 1000);
    add("Merica bubuk", 1, "gram", 100);
    add("Gula pasir", 3, "gram", 1000);
    add("Kaldu bubuk", 3, "gram", 1000);
    if (has("sup", "kuah", "soto", "tom yum", "tomyum")) add("Air/kaldu", 300, "ml", 1000);
    if (has("salad", "sayur")) { add("Selada", 70, "gram", 1000, 80); add("Tomat", 40, "gram", 1000, 90); add("Timun", 40, "gram", 1000, 85); }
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
  state.ingredients = recipe.ingredients.map(([name, used, unit, packSize, budomari]) => ({
    name,
    used,
    unit,
    packSize,
    packPrice: 0,
    budomari,
    useBudomari: budomari < 100
  }));
  state.autoRecipeKey = recipe.key;
  renderIngredients();
  calculate();
  updateRecipeStatus(recipe.generated
    ? `Bahan ${recipe.name} sudah disusun otomatis dari nama menunya (${recipe.ingredients.length} bahan). Ini patokan awal, jadi cek lagi takaran/bumbunya lalu isi harga kemasan sesuai harga pasar di tempatmu.`
    : `Bahan ${recipe.name} sudah diisi otomatis (${recipe.ingredients.length} bahan). Tinggal sesuaikan takaran dan isi harga kemasan sesuai harga pasar di tempatmu.`);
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

let state = loadState();

const fields = {
  menuName: document.querySelector("#menuName"),
  sellingPrice: document.querySelector("#sellingPrice"),
  targetMargin: document.querySelector("#targetMargin"),
  otherCost: document.querySelector("#otherCost"),
  wastePercent: document.querySelector("#wastePercent"),
  fixedDailyCost: document.querySelector("#fixedDailyCost"),
  portionsPerDay: document.querySelector("#portionsPerDay")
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

function numberValue(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function ingredientCost(ingredient) {
  const packSize = numberValue(ingredient.packSize);
  const budomari = ingredient.useBudomari ? Math.min(numberValue(ingredient.budomari ?? 100), 100) : 100;
  if (!packSize || !budomari) return 0;
  const usablePackSize = packSize * budomari / 100;
  return numberValue(ingredient.used) / usablePackSize * numberValue(ingredient.packPrice);
}

function renderIngredients() {
  rows.innerHTML = state.ingredients.map((ingredient, index) => `
    <tr>
      <td><input data-index="${index}" data-key="name" type="text" value="${escapeHtml(ingredient.name)}"></td>
      <td><input data-index="${index}" data-key="used" type="number" min="0" step="any" value="${ingredient.used}"></td>
      <td><input data-index="${index}" data-key="unit" type="text" value="${escapeHtml(ingredient.unit)}"></td>
      <td><input data-index="${index}" data-key="packSize" type="number" min="0" step="any" value="${ingredient.packSize}"></td>
      <td><input data-index="${index}" data-key="packPrice" type="number" min="0" step="100" value="${ingredient.packPrice}"></td>
      <td>
        <select data-index="${index}" data-key="mode" aria-label="Mode budomari ${escapeHtml(ingredient.name)}">
          <option value="non-budomari" ${ingredient.useBudomari ? "" : "selected"}>Non-budomari</option>
          <option value="budomari" ${ingredient.useBudomari ? "selected" : ""}>Budomari</option>
        </select>
      </td>
      <td><input data-index="${index}" data-key="budomari" type="number" min="0" max="100" step="0.5" value="${ingredient.budomari ?? 100}" ${ingredient.useBudomari ? "" : "disabled"} title="Aktif hanya pada mode Budomari."></td>
      <td class="cost">${rupiah.format(ingredientCost(ingredient))}</td>
      <td><button class="remove" type="button" data-remove="${index}" aria-label="Hapus bahan">×</button></td>
    </tr>
  `).join("");
}

function setText(id, value) {
  document.querySelector(id).textContent = value;
}

function calculate() {
  const ingredientSubtotal = state.ingredients.reduce((total, item) => total + ingredientCost(item), 0);
  const waste = ingredientSubtotal * numberValue(state.wastePercent) / 100;
  const hpp = ingredientSubtotal + waste + numberValue(state.otherCost);
  const sellingPrice = numberValue(state.sellingPrice);
  const margin = sellingPrice - hpp;
  const marginPercent = sellingPrice ? margin / sellingPrice * 100 : 0;
  const targetMargin = Math.min(numberValue(state.targetMargin), 95);
  const recommended = hpp && targetMargin < 100
    ? Math.ceil((hpp / (1 - targetMargin / 100)) / 500) * 500
    : 0;
  const portions = numberValue(state.portionsPerDay);
  const dailyGross = margin * portions;
  const dailyNet = dailyGross - numberValue(state.fixedDailyCost);
  const breakEven = margin > 0 ? Math.ceil(numberValue(state.fixedDailyCost) / margin) : null;

  setText("#resultMenuName", state.menuName || "menu");
  setText("#hppResult", rupiah.format(hpp));
  setText("#ingredientSubtotal", rupiah.format(ingredientSubtotal));
  setText("#wasteResult", rupiah.format(waste));
  setText("#marginResult", rupiah.format(margin));
  setText("#marginPercentResult", `${marginPercent.toFixed(1).replace(".", ",")}%`);
  setText("#recommendedPrice", rupiah.format(recommended));
  setText("#dailyGross", rupiah.format(dailyGross));
  setText("#dailyNet", rupiah.format(dailyNet));
  setText("#breakEven", breakEven === null ? "Tidak tercapai" : `${breakEven} porsi/hari`);

  const status = document.querySelector("#marginStatus");
  status.className = "status";
  if (margin <= 0) {
    status.classList.add("bad");
    status.textContent = "Harga jual belum menutup HPP. Naikkan harga atau turunkan biaya bahan.";
  } else if (marginPercent < 40) {
    status.classList.add("warn");
    status.textContent = "Margin masih tipis untuk cafe. Cek lagi harga bahan dan harga jualnya.";
  } else if (marginPercent < 60) {
    status.classList.add("good");
    status.textContent = "Margin sudah cukup sehat, selama volume penjualan dan biaya tetapnya terkendali.";
  } else {
    status.classList.add("good");
    status.textContent = "Margin kuat. Pastikan kualitas dan porsinya tetap konsisten.";
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function syncFields() {
  Object.entries(fields).forEach(([key, input]) => {
    input.value = state[key];
  });
}

Object.entries(fields).forEach(([key, input]) => {
  input.addEventListener("input", () => {
    state[key] = key === "menuName" ? input.value : numberValue(input.value);
    calculate();
    if (key === "menuName") {
      window.clearTimeout(window.__menuAutoTimer);
      window.__menuAutoTimer = window.setTimeout(() => autoFillRecipe(false), 700);
    }
  });
});

rows.addEventListener("input", (event) => {
  const input = event.target.closest("[data-index][data-key]");
  if (!input) return;
  const ingredient = state.ingredients[Number(input.dataset.index)];
  const key = input.dataset.key;
  state.autoRecipeKey = null;
  if (key === "mode") {
    ingredient.useBudomari = input.value === "budomari";
  } else {
    ingredient[key] = ["name", "unit"].includes(key) ? input.value : numberValue(input.value);
  }
  renderIngredients();
  calculate();
  const replacement = rows.querySelector(`[data-index="${input.dataset.index}"][data-key="${key}"]`);
  replacement.focus();
  if (replacement.setSelectionRange) {
    replacement.setSelectionRange(replacement.value.length, replacement.value.length);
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
  state.ingredients.push({ name: "Bahan baru", used: 1, unit: "pcs", packSize: 1, packPrice: 0, budomari: 100, useBudomari: false });
  renderIngredients();
  calculate();
});

document.querySelector("#resetButton").addEventListener("click", () => {
  state = structuredClone(exampleState);
  state.autoRecipeKey = null;
  syncFields();
  renderIngredients();
  calculate();
});

syncFields();
renderIngredients();
calculate();
