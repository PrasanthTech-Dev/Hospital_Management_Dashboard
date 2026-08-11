import { useEffect, useState } from "react";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import DataTable from "../components/common/DataTable";
import { TableSkeleton } from "../components/common/Skeletons";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import { TextField, SelectField } from "../components/common/FormFields";
import { appointments as initialAppointments } from "../data/appointments";
import { patients } from "../data/patients";
import { doctors } from "../data/doctors";
import { formatDate } from "../utils/format";
import { useToast } from "../context/ToastContext";

const emptyForm = { patientId: patients[0]?.id, doctorId: doctors[0]?.id, type: "Consultation", date: "2026-08-10", time: "10:00 AM", status: "Scheduled" };

export default function Appointments() {
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [statusFilter, setStatusFilter] = useState("All");
  const toastCtx = useToast();

  useEffect(() => {
    document.title = "Appointments — MediCore";
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  const filtered = statusFilter === "All" ? appointments : appointments.filter((a) => a.status === statusFilter);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (apt) => {
    setEditing(apt);
    setForm({ patientId: apt.patientId, doctorId: apt.doctorId, type: apt.type, date: apt.date, time: apt.time, status: apt.status });
    setModalOpen(true);
  };

  const remove = (apt) => {
    setAppointments((prev) => prev.filter((a) => a.id !== apt.id));
    toastCtx.showToast("Appointment cancelled", "info");
  };

  const submit = (e) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === form.patientId);
    const doctor = doctors.find((d) => d.id === form.doctorId);

    if (editing) {
      setAppointments((prev) =>
        prev.map((a) =>
          a.id === editing.id
            ? { ...a, ...form, patientName: patient.name, patientAvatar: patient.avatar, doctorName: doctor.name, department: doctor.specialization }
            : a
        )
      );
      toastCtx.showToast("Appointment updated", "success");
    } else {
      const newApt = {
        ...form,
        id: `APT-${3000 + appointments.length + 1}`,
        patientName: patient.name,
        patientAvatar: patient.avatar,
        doctorName: doctor.name,
        department: doctor.specialization,
      };
      setAppointments((prev) => [newApt, ...prev]);
      toastCtx.showToast("Appointment scheduled", "success");
    }
    setModalOpen(false);
  };

  const columns = [
    {
      key: "patientName",
      label: "Patient",
      sortable: true,
      render: (a) => (
        <div className="flex items-center gap-2.5">
          <img src={a.patientAvatar} alt={a.patientName} className="h-9 w-9 rounded-full object-cover" />
          <span className="font-medium text-ink">{a.patientName}</span>
        </div>
      ),
    },
    { key: "doctorName", label: "Doctor", sortable: true },
    { key: "type", label: "Type" },
    { key: "date", label: "Date & Time", sortable: true, render: (a) => `${formatDate(a.date)}, ${a.time}` },
    { key: "status", label: "Status", sortable: true, render: (a) => <Badge status={a.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (a) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => openEdit(a)} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-surface-alt text-ink-mute hover:text-primary transition-colors" aria-label="Edit appointment">
            <FiEdit2 size={14} />
          </button>
          <button onClick={() => remove(a)} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-danger-soft text-ink-mute hover:text-danger transition-colors" aria-label="Cancel appointment">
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
          <h1 className="font-display text-2xl font-bold text-ink">Appointment Management</h1>
          <p className="text-sm text-ink-mute mt-1">{appointments.length} total appointments</p>
        </div>
        <Button onClick={openAdd}>
          <FiPlus size={16} /> Schedule Appointment
        </Button>
      </div>

      {loading ? (
        <TableSkeleton />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          searchKeys={["patientName", "doctorName", "type"]}
          searchPlaceholder="Search by patient, doctor, type…"
          toolbar={
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-surface-alt border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary">
              {["All", "Scheduled", "Confirmed", "Pending", "Completed", "Cancelled", "No Show"].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          }
        />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Appointment" : "Schedule Appointment"} size="lg">
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField
            label="Patient"
            value={form.patientId}
            onChange={(e) => setForm((f) => ({ ...f, patientId: e.target.value }))}
            options={patients.map((p) => p.id)}
          />
          <SelectField
            label="Doctor"
            value={form.doctorId}
            onChange={(e) => setForm((f) => ({ ...f, doctorId: e.target.value }))}
            options={doctors.map((d) => d.id)}
          />
          <SelectField label="Appointment Type" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))} options={["Consultation", "Follow-up", "Surgery", "Diagnostic", "Vaccination", "Emergency"]} />
          <SelectField label="Status" value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} options={["Scheduled", "Confirmed", "Pending", "Completed", "Cancelled", "No Show"]} />
          <TextField label="Date" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
          <TextField label="Time" value={form.time} onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))} placeholder="e.g. 10:30 AM" />

          <div className="sm:col-span-2 flex justify-end gap-3 mt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editing ? "Save Changes" : "Schedule"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
