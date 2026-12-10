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
  return matches[0]?.recipe || null;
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
  updateRecipeStatus(`Bahan ${recipe.name} sudah diisi otomatis (${recipe.ingredients.length} bahan). Tinggal sesuaikan takaran dan isi harga kemasan sesuai harga pasar di tempatmu.`);
}

function autoFillRecipe(force = false) {
  const recipe = findRecipe(state.menuName);
  if (!recipe) {
    updateRecipeStatus("Menu ini belum ada di daftar resep otomatis. Kamu tetap bisa tambah bahan manual, atau minta Muse menambahkan resepnya.");
    return false;
  }
  if (!force && state.autoRecipeKey === recipe.key) return true;
  const canReplace = force || isPlaceholderIngredients() || isExampleIngredients() || Boolean(state.autoRecipeKey);
  if (!canReplace) {
    updateRecipeStatus(`Resep ${recipe.name} dikenali. Klik "Isi bahan otomatis" kalau mau mengganti bahan yang sekarang.`);
    return false;
  }
  if (force && !isPlaceholderIngredients() && !isExampleIngredients() && state.autoRecipeKey !== recipe.key) {
    const approved = window.confirm(`Ganti bahan sekarang dengan resep otomatis ${recipe.name}? Harga kemasan akan dikosongkan agar kamu isi sesuai harga pasar.`);
    if (!approved) return false;
  }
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
    if (key === "menuName") autoFillRecipe(false);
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
