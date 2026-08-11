import { patients } from "./patients";
import { doctors } from "./doctors";

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const rand = seededRandom(19);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

const types = ["Consultation", "Follow-up", "Surgery", "Diagnostic", "Vaccination", "Emergency"];
const times = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"];

export const appointments = Array.from({ length: 36 }, (_, i) => {
  const patient = pick(patients);
  const doctor = pick(doctors);
  const day = Math.floor(rand() * 20) - 5; // some past, some future relative to Aug 7 2026
  const date = new Date(2026, 7, 7 + day);
  const status = day < 0 ? pick(["Completed", "Completed", "Cancelled", "No Show"]) : pick(["Scheduled", "Scheduled", "Confirmed", "Pending"]);
  return {
    id: `APT-${String(3001 + i)}`,
    patientId: patient.id,
    patientName: patient.name,
    patientAvatar: patient.avatar,
    doctorId: doctor.id,
    doctorName: doctor.name,
    department: doctor.specialization,
    type: pick(types),
    date: date.toISOString().slice(0, 10),
    time: pick(times),
    status,
  };
});
