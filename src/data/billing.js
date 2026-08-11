import { patients } from "./patients";

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const rand = seededRandom(67);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

const services = ["Consultation Fee", "Room Charges", "Surgery Charges", "Lab Tests", "Pharmacy", "X-Ray / Imaging", "ICU Charges", "Nursing Care"];

export const invoices = Array.from({ length: 30 }, (_, i) => {
  const patient = pick(patients);
  const amount = Math.floor(rand() * 45000) + 1500;
  const status = pick(["Paid", "Paid", "Pending", "Pending", "Overdue", "Partially Paid"]);
  const date = new Date(2026, 6, Math.floor(rand() * 28) + 1);
  return {
    id: `INV-${String(5001 + i)}`,
    patientId: patient.id,
    patientName: patient.name,
    patientAvatar: patient.avatar,
    service: pick(services),
    amount,
    paidAmount: status === "Paid" ? amount : status === "Partially Paid" ? Math.floor(amount * 0.5) : 0,
    status,
    date: date.toISOString().slice(0, 10),
    dueDate: new Date(date.getTime() + 14 * 24 * 3600 * 1000).toISOString().slice(0, 10),
    paymentMethod: status === "Paid" ? pick(["Card", "UPI", "Cash", "Insurance"]) : "—",
  };
});
