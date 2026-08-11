function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const rand = seededRandom(53);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

const medicines = [
  { name: "Paracetamol 500mg", category: "Analgesic", unit: "Tablet" },
  { name: "Amoxicillin 250mg", category: "Antibiotic", unit: "Capsule" },
  { name: "Metformin 500mg", category: "Antidiabetic", unit: "Tablet" },
  { name: "Amlodipine 5mg", category: "Antihypertensive", unit: "Tablet" },
  { name: "Cetirizine 10mg", category: "Antihistamine", unit: "Tablet" },
  { name: "Omeprazole 20mg", category: "Antacid", unit: "Capsule" },
  { name: "Azithromycin 500mg", category: "Antibiotic", unit: "Tablet" },
  { name: "Ibuprofen 400mg", category: "Analgesic", unit: "Tablet" },
  { name: "Salbutamol Inhaler", category: "Bronchodilator", unit: "Inhaler" },
  { name: "Insulin Glargine", category: "Antidiabetic", unit: "Vial" },
  { name: "Atorvastatin 10mg", category: "Statin", unit: "Tablet" },
  { name: "Losartan 50mg", category: "Antihypertensive", unit: "Tablet" },
  { name: "Ondansetron 4mg", category: "Antiemetic", unit: "Tablet" },
  { name: "Ceftriaxone 1g", category: "Antibiotic", unit: "Injection" },
  { name: "Diazepam 5mg", category: "Sedative", unit: "Tablet" },
  { name: "Ringer Lactate IV", category: "IV Fluid", unit: "Bottle" },
  { name: "Normal Saline IV", category: "IV Fluid", unit: "Bottle" },
  { name: "Surgical Gloves (Box)", category: "Consumable", unit: "Box" },
  { name: "N95 Masks (Box)", category: "Consumable", unit: "Box" },
  { name: "Vitamin D3 60K", category: "Supplement", unit: "Capsule" },
];

export const medicineInventory = medicines.map((m, i) => {
  const stock = Math.floor(rand() * 500) + 5;
  const reorderLevel = 50;
  return {
    id: `MED-${String(400 + i)}`,
    ...m,
    stock,
    reorderLevel,
    status: stock === 0 ? "Out of Stock" : stock < reorderLevel ? "Low Stock" : "In Stock",
    price: Math.floor(rand() * 400) + 15,
    supplier: pick(["MedSupply Co.", "PharmaCorp", "HealthLine Distributors", "Wellness Pharma"]),
    expiryDate: `2027-${String(Math.floor(rand() * 12) + 1).padStart(2, "0")}-${String(Math.floor(rand() * 27) + 1).padStart(2, "0")}`,
  };
});
