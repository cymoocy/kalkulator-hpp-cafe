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
  });
});

rows.addEventListener("input", (event) => {
  const input = event.target.closest("[data-index][data-key]");
  if (!input) return;
  const ingredient = state.ingredients[Number(input.dataset.index)];
  const key = input.dataset.key;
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

document.querySelector("#addIngredientButton").addEventListener("click", () => {
  state.ingredients.push({ name: "Bahan baru", used: 1, unit: "pcs", packSize: 1, packPrice: 0, budomari: 100, useBudomari: false });
  renderIngredients();
  calculate();
});

document.querySelector("#resetButton").addEventListener("click", () => {
  state = structuredClone(exampleState);
  syncFields();
  renderIngredients();
  calculate();
});

syncFields();
renderIngredients();
calculate();
