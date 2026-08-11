import { useEffect, useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiEye } from "react-icons/fi";
import DataTable from "../components/common/DataTable";
import { TableSkeleton } from "../components/common/Skeletons";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import { TextField, SelectField } from "../components/common/FormFields";
import { patients as initialPatients } from "../data/patients";
import { useToast } from "../context/ToastContext";

const emptyForm = { name: "", age: "", gender: "Male", bloodGroup: "O+", phone: "", condition: "", department: "General Medicine", status: "Admitted" };

export default function Patients() {
  const [loading, setLoading] = useState(true);
  const [patients, setPatients] = useState(initialPatients);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewPatient, setViewPatient] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [statusFilter, setStatusFilter] = useState("All");
  const toastCtx = useToast();

  useEffect(() => {
    document.title = "Patients — MediCore";
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  const filtered = statusFilter === "All" ? patients : patients.filter((p) => p.status === statusFilter);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (patient) => {
    setEditing(patient);
    setForm({ ...patient });
    setErrors({});
    setModalOpen(true);
  };

  const removePatient = (patient) => {
    setPatients((prev) => prev.filter((p) => p.id !== patient.id));
    toastCtx.showToast(`${patient.name}'s record was removed`, "info");
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!form.age || form.age <= 0) errs.age = "Enter a valid age";
    if (!/^\+?[\d\s]{10,15}$/.test(form.phone)) errs.phone = "Enter a valid phone number";
    if (!form.condition.trim()) errs.condition = "Required";
    return errs;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (editing) {
      setPatients((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...form, age: Number(form.age) } : p)));
      toastCtx.showToast("Patient record updated", "success");
    } else {
      const newPatient = {
        ...form,
        id: `PT-${1000 + patients.length + 1}`,
        age: Number(form.age),
        doctor: "Dr. Sharma",
        admissionDate: new Date().toISOString().slice(0, 10),
        room: form.status === "Admitted" ? `A-${100 + patients.length}` : "—",
        avatar: `https://i.pravatar.cc/150?img=${(patients.length % 70) + 1}`,
      };
      setPatients((prev) => [newPatient, ...prev]);
      toastCtx.showToast("New patient added", "success");
    }
    setModalOpen(false);
  };

  const columns = [
    {
      key: "name",
      label: "Patient",
      sortable: true,
      render: (p) => (
        <div className="flex items-center gap-2.5">
          <img src={p.avatar} alt={p.name} className="h-9 w-9 rounded-full object-cover" />
          <div>
            <p className="font-medium text-ink">{p.name}</p>
            <p className="text-xs text-ink-mute">{p.id}</p>
          </div>
        </div>
      ),
    },
    { key: "age", label: "Age/Gender", sortable: true, render: (p) => `${p.age} / ${p.gender}` },
    { key: "condition", label: "Condition" },
    { key: "department", label: "Department", sortable: true },
    { key: "room", label: "Room" },
    { key: "status", label: "Status", sortable: true, render: (p) => <Badge status={p.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (p) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => setViewPatient(p)} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-surface-alt text-ink-mute hover:text-primary transition-colors" aria-label="View patient">
            <FiEye size={15} />
          </button>
          <button onClick={() => openEdit(p)} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-surface-alt text-ink-mute hover:text-primary transition-colors" aria-label="Edit patient">
            <FiEdit2 size={14} />
          </button>
          <button onClick={() => removePatient(p)} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-danger-soft text-ink-mute hover:text-danger transition-colors" aria-label="Delete patient">
            <FiTrash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Patient Management</h1>
          <p className="text-sm text-ink-mute mt-1">{patients.length} total patients on record</p>
        </div>
        <Button onClick={openAdd}>
          <FiPlus size={16} /> Add Patient
        </Button>
      </div>

      {loading ? (
        <TableSkeleton />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          searchKeys={["name", "id", "condition", "phone"]}
          searchPlaceholder="Search patients by name, ID, condition…"
          onRowClick={setViewPatient}
          toolbar={
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-surface-alt border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary">
              {["All", "Admitted", "Discharged", "Under Observation", "Critical"].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          }
        />
      )}

      {/* Add/Edit modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Patient" : "Add New Patient"} size="lg">
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Full Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Enter Full Name" error={errors.name} />
          <TextField label="Age" type="number" value={form.age} onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))} placeholder="Enter Age" error={errors.age} />
          <SelectField label="Gender" value={form.gender} onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value }))} options={["Male", "Female"]} />
          <SelectField label="Blood Group" value={form.bloodGroup} onChange={(e) => setForm((f) => ({ ...f, bloodGroup: e.target.value }))} options={["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]} />
          <TextField label="Phone Number" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="Enter Phone Number" error={errors.phone} />
          <SelectField label="Department" value={form.department} onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))} options={["Cardiology", "Orthopedics", "General Medicine", "Pediatrics", "Neurology", "Gynecology", "ENT", "Dermatology"]} />
          <SelectField label="Status" value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} options={["Admitted", "Discharged", "Under Observation", "Critical"]} />
          <TextField label="Condition / Diagnosis" className="sm:col-span-2" value={form.condition} onChange={(e) => setForm((f) => ({ ...f, condition: e.target.value }))} placeholder="Enter Condition" error={errors.condition} />

          <div className="sm:col-span-2 flex justify-end gap-3 mt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editing ? "Save Changes" : "Add Patient"}</Button>
          </div>
        </form>
      </Modal>

      {/* View modal */}
      <Modal open={!!viewPatient} onClose={() => setViewPatient(null)} title="Patient Details">
        {viewPatient && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <img src={viewPatient.avatar} alt={viewPatient.name} className="h-16 w-16 rounded-full object-cover" />
              <div>
                <p className="font-display text-lg font-bold text-ink">{viewPatient.name}</p>
                <p className="text-sm text-ink-mute">{viewPatient.id}</p>
                <Badge status={viewPatient.status} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                ["Age / Gender", `${viewPatient.age} yrs, ${viewPatient.gender}`],
                ["Blood Group", viewPatient.bloodGroup],
                ["Phone", viewPatient.phone],
                ["Department", viewPatient.department],
                ["Attending Doctor", viewPatient.doctor],
                ["Room", viewPatient.room],
                ["Admission Date", viewPatient.admissionDate],
                ["Condition", viewPatient.condition],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-ink-mute">{label}</p>
                  <p className="text-ink font-medium mt-0.5">{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
