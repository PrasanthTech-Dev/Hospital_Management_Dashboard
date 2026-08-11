const firstNames = ["Aarav", "Vivaan", "Ishaan", "Priya", "Ananya", "Diya", "Kabir", "Meera", "Rohan", "Sanya", "Arjun", "Kavya", "Nikhil", "Riya", "Aditya", "Neha", "Karan", "Pooja", "Vikram", "Anjali"];
const lastNames = ["Sharma", "Verma", "Iyer", "Reddy", "Nair", "Gupta", "Menon", "Kapoor", "Rao", "Joshi", "Malhotra", "Chopra", "Bhatt", "Desai", "Pillai"];
const conditions = ["Hypertension", "Type 2 Diabetes", "Fracture - Left Tibia", "Post-Surgical Recovery", "Pneumonia", "Cardiac Arrhythmia", "Appendicitis", "Migraine", "Asthma", "Kidney Stones", "Routine Checkup", "Maternity Care"];
const departments = ["Cardiology", "Orthopedics", "General Medicine", "Pediatrics", "Neurology", "Gynecology", "ENT", "Dermatology"];
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const rand = seededRandom(42);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

export const patients = Array.from({ length: 42 }, (_, i) => {
  const status = pick(["Admitted", "Admitted", "Discharged", "Discharged", "Discharged", "Under Observation", "Critical"]);
  const admDate = new Date(2026, 6, Math.floor(rand() * 28) + 1);
  return {
    id: `PT-${String(1001 + i)}`,
    name: `${pick(firstNames)} ${pick(lastNames)}`,
    age: Math.floor(rand() * 70) + 5,
    gender: pick(["Male", "Female"]),
    bloodGroup: pick(bloodGroups),
    phone: `+91 ${Math.floor(70000 + rand() * 29999)}${Math.floor(10000 + rand() * 89999)}`,
    condition: pick(conditions),
    department: pick(departments),
    doctor: `Dr. ${pick(lastNames)}`,
    status,
    admissionDate: admDate.toISOString().slice(0, 10),
    room: status === "Admitted" || status === "Critical" || status === "Under Observation" ? `${pick(["A", "B", "C", "D"])}-${Math.floor(rand() * 40) + 100}` : "—",
    avatar: `https://i.pravatar.cc/150?img=${(i % 70) + 1}`,
  };
});

export const getPatientById = (id) => patients.find((p) => p.id === id);
