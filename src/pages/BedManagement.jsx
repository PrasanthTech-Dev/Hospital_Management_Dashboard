import { useEffect, useState } from "react";
import { FiLayers } from "react-icons/fi";
import { beds as initialBeds, wardSummary } from "../data/beds";
import { StatCardSkeleton } from "../components/common/Skeletons";
import { useToast } from "../context/ToastContext";
import Modal from "../components/common/Modal";
import Badge from "../components/common/Badge";

const statusColors = {
  Available: "bg-success-soft border-success/30 text-success",
  Occupied: "bg-danger-soft border-danger/30 text-danger",
  Reserved: "bg-warning-soft border-warning/30 text-warning",
  Maintenance: "bg-surface-muted border-border text-ink-mute",
};

export default function BedManagement() {
  const [loading, setLoading] = useState(true);
  const [beds, setBeds] = useState(initialBeds);
  const [wardFilter, setWardFilter] = useState("All");
  const [selectedBed, setSelectedBed] = useState(null);
  const toastCtx = useToast();

  useEffect(() => {
    document.title = "Bed Management — MediCore";
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  const wards = ["All", ...wardSummary.map((w) => w.name)];
  const filteredBeds = wardFilter === "All" ? beds : beds.filter((b) => b.ward === wardFilter);

  const setBedStatus = (bed, status) => {
    setBeds((prev) => prev.map((b) => (b.id === bed.id ? { ...b, status, patientName: status === "Occupied" ? b.patientName : null } : b)));
    toastCtx.showToast(`${bed.bedNumber} marked as ${status}`, "success");
    setSelectedBed(null);
  };

  const totalBeds = beds.length;
  const totalOccupied = beds.filter((b) => b.status === "Occupied").length;
  const totalAvailable = beds.filter((b) => b.status === "Available").length;
  const occupancyRate = Math.round((totalOccupied / totalBeds) * 100);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Bed Management</h1>
        <p className="text-sm text-ink-mute mt-1">{totalBeds} total beds · {totalAvailable} available · {occupancyRate}% occupancy</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wardSummary.map((ward) => (
            <button
              key={ward.name}
              onClick={() => setWardFilter(ward.name)}
              className={`text-left bg-surface border rounded-xl p-5 transition-colors ${wardFilter === ward.name ? "border-primary" : "border-border hover:border-ink-mute"}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="h-9 w-9 rounded-lg bg-primary-soft text-primary flex items-center justify-center">
                  <FiLayers size={17} />
                </div>
                <span className="text-xs text-ink-mute">{ward.floor}</span>
              </div>
              <p className="font-display font-semibold text-ink mb-2">{ward.name}</p>
              <div className="flex items-center gap-1 h-2 rounded-full overflow-hidden bg-surface-muted mb-2">
                <div className="h-full bg-danger" style={{ width: `${(ward.occupied / ward.total) * 100}%` }} />
                <div className="h-full bg-warning" style={{ width: `${(ward.reserved / ward.total) * 100}%` }} />
                <div className="h-full bg-success" style={{ width: `${(ward.available / ward.total) * 100}%` }} />
              </div>
              <p className="text-xs text-ink-mute">{ward.occupied} occupied · {ward.available} available of {ward.total}</p>
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        {wards.map((w) => (
          <button
            key={w}
            onClick={() => setWardFilter(w)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              wardFilter === w ? "bg-primary text-white border-primary" : "border-border text-ink-dim hover:bg-surface-alt"
            }`}
          >
            {w}
          </button>
        ))}
        <div className="flex items-center gap-3 ml-auto text-xs text-ink-dim">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success" /> Available</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-danger" /> Occupied</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warning" /> Reserved</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-ink-mute" /> Maintenance</span>
        </div>
      </div>

      {loading ? (
        <div className="skeleton h-96 rounded-xl" />
      ) : (
        <div className="bg-surface border border-border rounded-xl p-5">
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-10 gap-2.5">
            {filteredBeds.map((bed) => (
              <button
                key={bed.id}
                onClick={() => setSelectedBed(bed)}
                title={`${bed.bedNumber} — ${bed.status}`}
                className={`aspect-square rounded-lg border flex flex-col items-center justify-center text-[10px] font-semibold transition-transform hover:scale-105 ${statusColors[bed.status]}`}
              >
                {bed.bedNumber}
              </button>
            ))}
          </div>
        </div>
      )}

      <Modal open={!!selectedBed} onClose={() => setSelectedBed(null)} title={selectedBed?.bedNumber} size="sm">
        {selectedBed && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-dim">Ward</span>
              <span className="text-sm font-medium text-ink">{selectedBed.ward}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-dim">Status</span>
              <Badge status={selectedBed.status} />
            </div>
            {selectedBed.patientName && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-dim">Patient</span>
                <span className="text-sm font-medium text-ink">{selectedBed.patientName}</span>
              </div>
            )}
            <p className="text-xs text-ink-mute">Tap below to update this bed's status.</p>
            <div className="flex gap-2 flex-wrap">
              {["Available", "Occupied", "Reserved", "Maintenance"].map((s) => (
                <button
                  key={s}
                  onClick={() => setBedStatus(selectedBed, s)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border border-border hover:bg-surface-alt transition-colors"
                >
                  Mark {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
