import { useEffect, useState } from "react";
import { FiPlus, FiEye, FiDownload, FiDollarSign } from "react-icons/fi";
import DataTable from "../components/common/DataTable";
import { TableSkeleton } from "../components/common/Skeletons";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import { TextField, SelectField } from "../components/common/FormFields";
import StatCard from "../components/dashboard/StatCard";
import { invoices as initialInvoices } from "../data/billing";
import { patients } from "../data/patients";
import { formatCurrency, formatDate } from "../utils/format";
import { useToast } from "../context/ToastContext";

const services = ["Consultation Fee", "Room Charges", "Surgery Charges", "Lab Tests", "Pharmacy", "X-Ray / Imaging", "ICU Charges", "Nursing Care"];
const emptyForm = { patientId: patients[0]?.id, service: "Consultation Fee", amount: "", status: "Pending" };

export default function Billing() {
  const [loading, setLoading] = useState(true);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewInvoice, setViewInvoice] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [statusFilter, setStatusFilter] = useState("All");
  const toastCtx = useToast();

  useEffect(() => {
    document.title = "Billing — MediCore";
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  const filtered = statusFilter === "All" ? invoices : invoices.filter((i) => i.status === statusFilter);
  const totalRevenue = invoices.filter((i) => i.status === "Paid").reduce((sum, i) => sum + i.amount, 0);
  const totalPending = invoices.filter((i) => i.status !== "Paid").reduce((sum, i) => sum + (i.amount - i.paidAmount), 0);
  const overdueCount = invoices.filter((i) => i.status === "Overdue").length;

  const openAdd = () => {
    setForm(emptyForm);
    setErrors({});
    setModalOpen(true);
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.amount || form.amount <= 0) errs.amount = "Enter a valid amount";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const patient = patients.find((p) => p.id === form.patientId);
    const today = new Date();
    const newInvoice = {
      id: `INV-${5000 + invoices.length + 1}`,
      patientId: patient.id,
      patientName: patient.name,
      patientAvatar: patient.avatar,
      service: form.service,
      amount: Number(form.amount),
      paidAmount: form.status === "Paid" ? Number(form.amount) : 0,
      status: form.status,
      date: today.toISOString().slice(0, 10),
      dueDate: new Date(today.getTime() + 14 * 24 * 3600 * 1000).toISOString().slice(0, 10),
      paymentMethod: form.status === "Paid" ? "Card" : "—",
    };
    setInvoices((prev) => [newInvoice, ...prev]);
    toastCtx.showToast("Invoice created", "success");
    setModalOpen(false);
  };

  const markPaid = (invoice) => {
    setInvoices((prev) => prev.map((i) => (i.id === invoice.id ? { ...i, status: "Paid", paidAmount: i.amount, paymentMethod: "Card" } : i)));
    toastCtx.showToast(`Invoice ${invoice.id} marked as paid`, "success");
    setViewInvoice(null);
  };

  const columns = [
    { key: "id", label: "Invoice ID", sortable: true, render: (i) => <span className="font-medium text-ink">{i.id}</span> },
    {
      key: "patientName",
      label: "Patient",
      sortable: true,
      render: (i) => (
        <div className="flex items-center gap-2.5">
          <img src={i.patientAvatar} alt={i.patientName} className="h-8 w-8 rounded-full object-cover" />
          {i.patientName}
        </div>
      ),
    },
    { key: "service", label: "Service" },
    { key: "amount", label: "Amount", sortable: true, render: (i) => formatCurrency(i.amount) },
    { key: "date", label: "Date", sortable: true, render: (i) => formatDate(i.date) },
    { key: "status", label: "Status", sortable: true, render: (i) => <Badge status={i.status} /> },
    {
      key: "actions",
      label: "",
      render: (i) => (
        <button onClick={(e) => { e.stopPropagation(); setViewInvoice(i); }} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-surface-alt text-ink-mute hover:text-primary transition-colors" aria-label="View invoice">
          <FiEye size={15} />
        </button>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Billing & Invoices</h1>
          <p className="text-sm text-ink-mute mt-1">{invoices.length} invoices on record</p>
        </div>
        <Button onClick={openAdd}>
          <FiPlus size={16} /> Create Invoice
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={FiDollarSign} label="Total Revenue Collected" value={formatCurrency(totalRevenue)} accent="success" />
        <StatCard icon={FiDollarSign} label="Pending Collection" value={formatCurrency(totalPending)} accent="warning" />
        <StatCard icon={FiDollarSign} label="Overdue Invoices" value={overdueCount} accent="danger" />
      </div>

      {loading ? (
        <TableSkeleton />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          searchKeys={["id", "patientName", "service"]}
          searchPlaceholder="Search by invoice ID, patient, service…"
          onRowClick={setViewInvoice}
          toolbar={
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-surface-alt border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary">
              {["All", "Paid", "Pending", "Overdue", "Partially Paid"].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          }
        />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Invoice">
        <form onSubmit={submit} className="flex flex-col gap-4">
          <SelectField label="Patient" value={form.patientId} onChange={(e) => setForm((f) => ({ ...f, patientId: e.target.value }))} options={patients.map((p) => p.id)} />
          <SelectField label="Service" value={form.service} onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))} options={services} />
          <TextField label="Amount (₹)" type="number" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} placeholder="Enter Amount" error={errors.amount} />
          <SelectField label="Status" value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} options={["Pending", "Paid"]} />

          <div className="flex justify-end gap-3 mt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Invoice</Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!viewInvoice} onClose={() => setViewInvoice(null)} title={viewInvoice?.id}>
        {viewInvoice && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <img src={viewInvoice.patientAvatar} alt={viewInvoice.patientName} className="h-12 w-12 rounded-full object-cover" />
              <div>
                <p className="font-medium text-ink">{viewInvoice.patientName}</p>
                <p className="text-xs text-ink-mute">{viewInvoice.patientId}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm border-t border-border pt-4">
              {[
                ["Service", viewInvoice.service],
                ["Amount", formatCurrency(viewInvoice.amount)],
                ["Paid Amount", formatCurrency(viewInvoice.paidAmount)],
                ["Balance Due", formatCurrency(viewInvoice.amount - viewInvoice.paidAmount)],
                ["Invoice Date", formatDate(viewInvoice.date)],
                ["Due Date", formatDate(viewInvoice.dueDate)],
                ["Payment Method", viewInvoice.paymentMethod],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-ink-mute">{label}</p>
                  <p className="text-ink font-medium mt-0.5">{value}</p>
                </div>
              ))}
              <div>
                <p className="text-xs text-ink-mute mb-1">Status</p>
                <Badge status={viewInvoice.status} />
              </div>
            </div>
            <div className="flex gap-3 border-t border-border pt-4">
              <Button variant="outline" className="flex-1">
                <FiDownload size={14} /> Download PDF
              </Button>
              {viewInvoice.status !== "Paid" && (
                <Button className="flex-1" onClick={() => markPaid(viewInvoice)}>
                  Mark as Paid
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
