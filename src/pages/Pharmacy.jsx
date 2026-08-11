import { useEffect, useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiAlertTriangle } from "react-icons/fi";
import DataTable from "../components/common/DataTable";
import { TableSkeleton } from "../components/common/Skeletons";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import { TextField, SelectField } from "../components/common/FormFields";
import { medicineInventory as initialInventory } from "../data/pharmacy";
import { formatCurrency } from "../utils/format";
import { useToast } from "../context/ToastContext";

const categories = ["Analgesic", "Antibiotic", "Antidiabetic", "Antihypertensive", "Antihistamine", "Antacid", "Bronchodilator", "Statin", "Antiemetic", "Sedative", "IV Fluid", "Consumable", "Supplement"];
const emptyForm = { name: "", category: "Analgesic", unit: "Tablet", stock: "", price: "", supplier: "", expiryDate: "2027-12-31" };

export default function Pharmacy() {
  const [loading, setLoading] = useState(true);
  const [inventory, setInventory] = useState(initialInventory);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [statusFilter, setStatusFilter] = useState("All");
  const toastCtx = useToast();

  useEffect(() => {
    document.title = "Pharmacy — MediCore";
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  const withStatus = (item) => ({
    ...item,
    status: item.stock === 0 ? "Out of Stock" : item.stock < item.reorderLevel ? "Low Stock" : "In Stock",
  });

  const filtered = (statusFilter === "All" ? inventory : inventory.filter((m) => withStatus(m).status === statusFilter)).map(withStatus);
  const lowStockCount = inventory.filter((m) => withStatus(m).status !== "In Stock").length;

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ ...item });
    setErrors({});
    setModalOpen(true);
  };

  const remove = (item) => {
    setInventory((prev) => prev.filter((m) => m.id !== item.id));
    toastCtx.showToast(`${item.name} removed from inventory`, "info");
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Required";
    if (form.stock === "" || form.stock < 0) errs.stock = "Enter a valid quantity";
    if (form.price === "" || form.price < 0) errs.price = "Enter a valid price";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (editing) {
      setInventory((prev) => prev.map((m) => (m.id === editing.id ? { ...m, ...form, stock: Number(form.stock), price: Number(form.price) } : m)));
      toastCtx.showToast("Inventory item updated", "success");
    } else {
      const newItem = { ...form, id: `MED-${400 + inventory.length + 1}`, stock: Number(form.stock), price: Number(form.price), reorderLevel: 50 };
      setInventory((prev) => [newItem, ...prev]);
      toastCtx.showToast("New medicine added to inventory", "success");
    }
    setModalOpen(false);
  };

  const columns = [
    { key: "name", label: "Medicine", sortable: true, render: (m) => <span className="font-medium text-ink">{m.name}</span> },
    { key: "category", label: "Category" },
    { key: "stock", label: "Stock", sortable: true, render: (m) => `${m.stock} ${m.unit}${m.stock !== 1 ? "s" : ""}` },
    { key: "price", label: "Unit Price", sortable: true, render: (m) => formatCurrency(m.price) },
    { key: "supplier", label: "Supplier" },
    { key: "expiryDate", label: "Expiry" },
    { key: "status", label: "Status", sortable: true, render: (m) => <Badge status={m.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (m) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => openEdit(m)} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-surface-alt text-ink-mute hover:text-primary transition-colors" aria-label="Edit medicine">
            <FiEdit2 size={14} />
          </button>
          <button onClick={() => remove(m)} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-danger-soft text-ink-mute hover:text-danger transition-colors" aria-label="Remove medicine">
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
          <h1 className="font-display text-2xl font-bold text-ink">Pharmacy Inventory</h1>
          <p className="text-sm text-ink-mute mt-1">{inventory.length} items tracked</p>
        </div>
        <Button onClick={openAdd}>
          <FiPlus size={16} /> Add Medicine
        </Button>
      </div>

      {lowStockCount > 0 && (
        <div className="flex items-center gap-3 bg-warning-soft border border-warning/30 rounded-xl px-4 py-3">
          <FiAlertTriangle className="text-warning shrink-0" size={18} />
          <p className="text-sm text-ink">
            <span className="font-semibold">{lowStockCount} item{lowStockCount !== 1 ? "s" : ""}</span> running low or out of stock — reorder soon.
          </p>
        </div>
      )}

      {loading ? (
        <TableSkeleton />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          searchKeys={["name", "category", "supplier"]}
          searchPlaceholder="Search medicines, categories, suppliers…"
          toolbar={
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-surface-alt border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary">
              {["All", "In Stock", "Low Stock", "Out of Stock"].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          }
        />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Medicine" : "Add Medicine"} size="lg">
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Medicine Name" className="sm:col-span-2" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Enter Medicine Name" error={errors.name} />
          <SelectField label="Category" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} options={categories} />
          <SelectField label="Unit" value={form.unit} onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))} options={["Tablet", "Capsule", "Injection", "Vial", "Inhaler", "Bottle", "Box"]} />
          <TextField label="Stock Quantity" type="number" value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))} placeholder="Enter Stock Quantity" error={errors.stock} />
          <TextField label="Unit Price (₹)" type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} placeholder="Enter Unit Price" error={errors.price} />
          <TextField label="Supplier" value={form.supplier} onChange={(e) => setForm((f) => ({ ...f, supplier: e.target.value }))} placeholder="Enter Supplier Name" />
          <TextField label="Expiry Date" type="date" value={form.expiryDate} onChange={(e) => setForm((f) => ({ ...f, expiryDate: e.target.value }))} />

          <div className="sm:col-span-2 flex justify-end gap-3 mt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editing ? "Save Changes" : "Add Medicine"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
