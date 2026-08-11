const names = ["Dr. Anjali Sharma", "Dr. Rohan Verma", "Dr. Kavita Iyer", "Dr. Suresh Reddy", "Dr. Meena Nair", "Dr. Arvind Gupta", "Dr. Priya Menon", "Dr. Sanjay Kapoor", "Dr. Divya Rao", "Dr. Manoj Joshi", "Dr. Ritu Malhotra", "Dr. Ashok Chopra", "Dr. Neha Bhatt", "Dr. Karan Desai", "Dr. Shalini Pillai", "Dr. Vikram Sethi"];
const specializations = ["Cardiology", "Orthopedics", "General Medicine", "Pediatrics", "Neurology", "Gynecology", "ENT", "Dermatology"];

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const rand = seededRandom(7);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

export const doctors = names.map((name, i) => ({
  id: `DR-${String(200 + i)}`,
  name,
  specialization: specializations[i % specializations.length],
  experience: Math.floor(rand() * 20) + 3,
  phone: `+91 ${Math.floor(70000 + rand() * 29999)}${Math.floor(10000 + rand() * 89999)}`,
  email: `${name.toLowerCase().replace("dr. ", "").replace(" ", ".")}@medicore.com`,
  status: pick(["Available", "Available", "On Leave", "In Surgery", "Off Duty"]),
  patients: Math.floor(rand() * 30) + 5,
  rating: (rand() * 1.2 + 3.8).toFixed(1),
  schedule: pick(["Mon–Fri, 9AM–5PM", "Mon–Sat, 10AM–6PM", "Tue–Sat, 8AM–4PM", "Mon, Wed, Fri, 9AM–3PM"]),
  avatar: `https://i.pravatar.cc/150?img=${(i % 70) + 20}`,
}));

export const getDoctorById = (id) => doctors.find((d) => d.id === id);
