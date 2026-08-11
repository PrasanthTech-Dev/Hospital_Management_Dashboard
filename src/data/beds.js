import { patients } from "./patients";

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const rand = seededRandom(31);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

const wards = [
  { name: "General Ward", floor: "1st Floor", total: 40 },
  { name: "ICU", floor: "2nd Floor", total: 16 },
  { name: "Pediatric Ward", floor: "1st Floor", total: 20 },
  { name: "Maternity Ward", floor: "3rd Floor", total: 18 },
  { name: "Orthopedic Ward", floor: "2nd Floor", total: 24 },
  { name: "Private Rooms", floor: "4th Floor", total: 12 },
];

const admittedPatients = patients.filter((p) => p.status === "Admitted" || p.status === "Critical" || p.status === "Under Observation");

let bedCounter = 0;
export const beds = wards.flatMap((ward) =>
  Array.from({ length: ward.total }, (_, i) => {
    bedCounter++;
    const roll = rand();
    let status;
    if (roll < 0.55) status = "Occupied";
    else if (roll < 0.7) status = "Available";
    else if (roll < 0.85) status = "Reserved";
    else status = "Maintenance";

    const patient = status === "Occupied" ? pick(admittedPatients) : null;

    return {
      id: `BED-${String(bedCounter).padStart(3, "0")}`,
      ward: ward.name,
      floor: ward.floor,
      bedNumber: `${ward.name.split(" ")[0].slice(0, 3).toUpperCase()}-${i + 1}`,
      status,
      patientName: patient?.name || null,
      patientId: patient?.id || null,
      admittedOn: patient ? patient.admissionDate : null,
    };
  })
);

export const wardSummary = wards.map((ward) => {
  const wardBeds = beds.filter((b) => b.ward === ward.name);
  return {
    ...ward,
    occupied: wardBeds.filter((b) => b.status === "Occupied").length,
    available: wardBeds.filter((b) => b.status === "Available").length,
    reserved: wardBeds.filter((b) => b.status === "Reserved").length,
    maintenance: wardBeds.filter((b) => b.status === "Maintenance").length,
  };
});
