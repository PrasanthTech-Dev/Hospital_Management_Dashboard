import { useEffect, useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiStar, FiPhone, FiMail, FiClock } from "react-icons/fi";
import { TableSkeleton } from "../components/common/Skeletons";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import { TextField, SelectField } from "../components/common/FormFields";
import { doctors as initialDoctors } from "../data/doctors";
import { useToast } from "../context/ToastContext";

const specializations = ["Cardiology", "Orthopedics", "General Medicine", "Pediatrics", "Neurology", "Gynecology", "ENT", "Dermatology"];
const emptyForm = { name: "", specialization: "Cardiology", experience: "", phone: "", email: "", status: "Available", schedule: "Mon–Fri, 9AM–5PM" };

export default function Doctors() {
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState(initialDoctors);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [specFilter, setSpecFilter] = useState("All");
  const toastCtx = useToast();

  useEffect(() => {
    document.title = "Doctors — MediCore";
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  const filtered = specFilter === "All" ? doctors : doctors.filter((d) => d.specialization === specFilter);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (doctor) => {
    setEditing(doctor);
    setForm({ ...doctor });
    setErrors({});
    setModalOpen(true);
  };

  const remove = (doctor) => {
    setDoctors((prev) => prev.filter((d) => d.id !== doctor.id));
    toastCtx.showToast(`${doctor.name} removed from staff`, "info");
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email";
    if (!/^\+?[\d\s]{10,15}$/.test(form.phone)) errs.phone = "Enter a valid phone number";
    return errs;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (editing) {
      setDoctors((prev) => prev.map((d) => (d.id === editing.id ? { ...d, ...form, experience: Number(form.experience) } : d)));
      toastCtx.showToast("Doctor profile updated", "success");
    } else {
      const newDoctor = {
        ...form,
        id: `DR-${200 + doctors.length + 1}`,
        experience: Number(form.experience) || 1,
        patients: 0,
        rating: "4.5",
        avatar: `https://i.pravatar.cc/150?img=${(doctors.length % 70) + 20}`,
      };
      setDoctors((prev) => [newDoctor, ...prev]);
      toastCtx.showToast("New doctor added", "success");
    }
    setModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Doctor Management</h1>
          <p className="text-sm text-ink-mute mt-1">{doctors.length} specialists on staff</p>
        </div>
        <Button onClick={openAdd}>
          <FiPlus size={16} /> Add Doctor
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", ...specializations].map((s) => (
          <button
            key={s}
            onClick={() => setSpecFilter(s)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              specFilter === s ? "bg-primary text-white border-primary" : "border-border text-ink-dim hover:bg-surface-alt"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton h-56 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((doc) => (
            <div key={doc.id} className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img src={doc.avatar} alt={doc.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="font-medium text-ink">{doc.name}</p>
                    <p className="text-xs text-ink-mute">{doc.specialization}</p>
                  </div>
                </div>
                <Badge status={doc.status} />
              </div>

              <div className="flex items-center gap-1 text-xs text-warning">
                <FiStar className="fill-current" size={13} /> {doc.rating}
                <span className="text-ink-mute ml-1">· {doc.experience} yrs experience · {doc.patients} patients</span>
              </div>

              <div className="flex flex-col gap-1.5 text-xs text-ink-dim border-t border-border pt-3">
                <span className="flex items-center gap-1.5"><FiPhone size={12} /> {doc.phone}</span>
                <span className="flex items-center gap-1.5 truncate"><FiMail size={12} /> {doc.email}</span>
                <span className="flex items-center gap-1.5"><FiClock size={12} /> {doc.schedule}</span>
              </div>

              <div className="flex gap-2 mt-1">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => openEdit(doc)}>
                  <FiEdit2 size={13} /> Edit
                </Button>
                <Button size="sm" variant="ghost" onClick={() => remove(doc)} aria-label="Remove doctor">
                  <FiTrash2 size={13} className="text-danger" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Doctor" : "Add New Doctor"} size="lg">
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Full Name" className="sm:col-span-2" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Enter Full Name" error={errors.name} />
          <SelectField label="Specialization" value={form.specialization} onChange={(e) => setForm((f) => ({ ...f, specialization: e.target.value }))} options={specializations} />
          <TextField label="Experience (years)" type="number" value={form.experience} onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))} placeholder="Enter Years of Experience" />
          <TextField label="Phone Number" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="Enter Phone Number" error={errors.phone} />
          <TextField label="Email Address" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="Enter Email Address" error={errors.email} />
          <SelectField label="Status" value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} options={["Available", "On Leave", "In Surgery", "Off Duty"]} />
          <TextField label="Schedule" value={form.schedule} onChange={(e) => setForm((f) => ({ ...f, schedule: e.target.value }))} placeholder="Enter Schedule" />

          <div className="sm:col-span-2 flex justify-end gap-3 mt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editing ? "Save Changes" : "Add Doctor"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
