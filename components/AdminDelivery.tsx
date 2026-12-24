"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

type Zone = {
  id: string;
  name: string;
  areas: string[];
  fee: number;
  delivery_time: string | null;
  active: boolean;
};

const fmt = (n: number) => `₦${Number(n).toLocaleString()}`;

export default function AdminDelivery() {
  const [zones, setZones] = useState<Zone[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [areas, setAreas] = useState<string[]>([]);
  const [areaInput, setAreaInput] = useState("");
  const [fee, setFee] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [active, setActive] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  async function loadZones() {
    try {
      const res = await fetch("/api/admin/delivery-zones");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to load");
      setZones(data.zones);
      if (data.zones[0] && !selectedId) populateForm(data.zones[0]);
    } catch (err) {
      toast.error("Could not load delivery zones");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadZones();
  }, []);

  function populateForm(zone: Zone) {
    setSelectedId(zone.id);
    setName(zone.name);
    setAreas(zone.areas ?? []);
    setFee(String(zone.fee));
    setDeliveryTime(zone.delivery_time ?? "");
    setActive(zone.active);
    setAreaInput("");
  }

  function startNewZone() {
    setSelectedId(null);
    setName("");
    setAreas([]);
    setAreaInput("");
    setFee("");
    setDeliveryTime("");
    setActive(true);
  }

  function addArea(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const trimmed = areaInput.trim();
    if (!trimmed) return;
    if (!areas.includes(trimmed)) setAreas((prev) => [...prev, trimmed]);
    setAreaInput("");
  }

  function removeArea(area: string) {
    setAreas((prev) => prev.filter((a) => a !== area));
  }

  async function toggleActive(zone: Zone) {
    try {
      const res = await fetch("/api/admin/delivery-zones", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...zone, active: !zone.active }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setZones((prev) => prev.map((z) => (z.id === zone.id ? data.zone : z)));
      if (zone.id === selectedId) setActive(data.zone.active);
    } catch {
      toast.error("Could not update zone");
    }
  }

  async function handleSave() {
    if (!name.trim()) {
      toast.error("Zone name is required");
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        name: name.trim(),
        areas,
        fee: Number(fee) || 0,
        delivery_time: deliveryTime.trim() || null,
        active,
      };

      const res = await fetch("/api/admin/delivery-zones", {
        method: selectedId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedId ? { id: selectedId, ...payload } : payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to save");

      if (selectedId) {
        setZones((prev) => prev.map((z) => (z.id === selectedId ? data.zone : z)));
        toast.success("Zone updated");
      } else {
        setZones((prev) => [...prev, data.zone]);
        populateForm(data.zone);
        toast.success("Zone added");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save zone");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!selectedId) return;
    if (!confirm("Delete this delivery zone?")) return;

    try {
      const res = await fetch("/api/admin/delivery-zones", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selectedId }),
      });
      if (!res.ok) throw new Error("Failed to delete");
      setZones((prev) => prev.filter((z) => z.id !== selectedId));
      startNewZone();
      toast.success("Zone deleted");
    } catch {
      toast.error("Could not delete zone");
    }
  }

  const filtered = zones.filter((z) =>
    z.name.toLowerCase().includes(search.toLowerCase()) ||
    (z.areas ?? []).some((a) => a.toLowerCase().includes(search.toLowerCase()))
  );

  const activeCount = zones.filter((z) => z.active).length;

  if (isLoading) return <DeliverySkeleton />;

  return (
    <div className="p-4 sm:p-6 md:p-10 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="font-serif text-[2rem] md:text-[2.4rem] leading-none text-black">Delivery</h1>
          <p className="text-gray-500 text-[0.9rem] mt-2">Set where you deliver and what each area costs</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 h-11 w-full sm:w-[300px] md:w-[340px]">
            {/* search icon */}
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search zones or areas..." className="text-[0.85rem] outline-0 flex-1 placeholder:text-gray-400" />
          </div>
          <span className="bg-[#EDE9FE] text-[#5B21B6] text-[0.75rem] font-medium rounded-full px-3 py-2">● Live data</span>
          <button className="h-11 w-11 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0">{/* bell icon */}</button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <p className="text-gray-500 text-[0.85rem]">{zones.length} zones · {activeCount} active</p>
        <button onClick={startNewZone} className="bg-black text-white rounded-full px-5 h-11 text-[0.85rem] font-semibold flex items-center gap-2">
          {/* plus icon */} Add zone
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        {/* Table */}
        <div className="min-w-0">
          <div className="bg-white rounded-2xl border border-gray-100 overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="text-gray-500 text-[0.7rem] tracking-wider uppercase border-b border-gray-100">
                  <th className="text-left py-3 pl-6">Zone</th>
                  <th className="text-left py-3">Areas covered</th>
                  <th className="text-left py-3">Fee</th>
                  <th className="text-left py-3">Time</th>
                  <th className="text-left py-3">Active</th>
                  <th className="text-right py-3 pr-6"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((z) => (
                  <tr key={z.id} onClick={() => populateForm(z)} className={`border-b border-gray-50 last:border-0 cursor-pointer transition-colors ${z.id === selectedId ? "bg-[#F7F5F0]" : "hover:bg-gray-50"}`}>
                    <td className="py-4 pl-6">
                      <p className="text-[0.9rem] font-semibold text-black">{z.name}</p>
                    </td>
                    <td className="py-4">
                      <div className="flex flex-wrap gap-1.5 max-w-[260px]">
                        {(z.areas ?? []).map((area) => (
                          <span key={area} className="bg-gray-100 text-gray-700 text-[0.75rem] rounded-full px-2.5 py-1">{area}</span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 text-[0.85rem] font-semibold text-black">{fmt(z.fee)}</td>
                    <td className="py-4 text-[0.8rem] text-gray-500">{z.delivery_time || "—"}</td>
                    <td className="py-4">
                      <Toggle on={z.active} onChange={(e) => { e.stopPropagation(); toggleActive(z); }} />
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <button onClick={(e) => { e.stopPropagation(); populateForm(z); }} className="text-[0.85rem] font-semibold text-black">Edit</button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-gray-400 text-[0.85rem]">No delivery zones yet. Click "Add zone" to create one.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-[0.8rem] mt-4">Customers pick their area at checkout, and the fee for that zone is added to their order.</p>
        </div>

        {/* Right: Edit / New zone panel */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-serif text-[1.8rem] leading-none text-black">{selectedId ? "Edit zone" : "New zone"}</h2>
            <button onClick={startNewZone} className="text-[0.8rem] font-semibold text-black">+ New zone</button>
          </div>
          <p className="text-gray-500 text-[0.8rem] mb-5">Customers pick their area at checkout, and this fee is added to their order.</p>

          {/* Zone name */}
          <div className="mb-4">
            <p className="text-[0.85rem] font-semibold text-black mb-1.5">Zone name</p>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Lekki / Ajah" className="border border-gray-200 rounded-xl h-12 w-full px-4 text-[0.9rem] outline-0" />
          </div>

          {/* Areas */}
          <div className="mb-4">
            <p className="text-[0.85rem] font-semibold text-black mb-1.5">Areas covered</p>
            <div className="border border-gray-200 rounded-xl p-3 min-h-[96px]">
              <div className="flex flex-wrap gap-2 mb-2">
                {areas.map((area) => (
                  <span key={area} className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-[0.8rem] rounded-full px-3 py-1">
                    {area}
                    <button onClick={() => removeArea(area)} className="text-gray-500 hover:text-black">×</button>
                  </span>
                ))}
              </div>
              <input value={areaInput} onChange={(e) => setAreaInput(e.target.value)} onKeyDown={addArea} placeholder="Type an area, press Enter" className="w-full text-[0.85rem] outline-0 placeholder:text-gray-400" />
            </div>
            <p className="text-gray-500 text-[0.75rem] mt-1.5">Customers see these when choosing where to deliver.</p>
          </div>

          {/* Fee + time */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <p className="text-[0.85rem] font-semibold text-black mb-1.5">Delivery fee</p>
              <input value={fee} onChange={(e) => setFee(e.target.value)} type="number" placeholder="10,500" className="border border-gray-200 rounded-xl h-12 w-full px-4 text-[0.9rem] outline-0" />
            </div>
            <div>
              <p className="text-[0.85rem] font-semibold text-black mb-1.5">Delivery time</p>
              <input value={deliveryTime} onChange={(e) => setDeliveryTime(e.target.value)} placeholder="Same day" className="border border-gray-200 rounded-xl h-12 w-full px-4 text-[0.9rem] outline-0" />
            </div>
          </div>

          {/* Active */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-4 mb-5">
            <div>
              <p className="text-[0.85rem] font-semibold text-black">Active</p>
              <p className="text-[0.75rem] text-gray-500">Inactive zones are hidden at checkout.</p>
            </div>
            <Toggle on={active} onChange={() => setActive((v) => !v)} />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button disabled={isSaving} onClick={handleSave} className="flex-1 bg-black text-white h-12 rounded-full text-[0.9rem] font-semibold disabled:opacity-50">{isSaving ? "Saving..." : "Save zone"}</button>
            {selectedId && (
              <button onClick={handleDelete} className="border border-[#FCA5A5] text-[#B91C1C] h-12 rounded-full px-6 text-[0.9rem] font-semibold">Delete</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Toggle({ on, onChange }: { on: boolean; onChange: (e: React.MouseEvent) => void }) {
  return (
    <button onClick={onChange} className={`relative h-6 w-11 rounded-full transition-colors ${on ? "bg-black" : "bg-gray-300"}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}

function DeliverySkeleton() {
  return (
    <div className="p-4 sm:p-6 md:p-10 max-w-[1400px] mx-auto animate-pulse">
      <div className="h-9 w-36 bg-gray-200 rounded mb-6" />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 grid gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="h-3.5 w-24 bg-gray-200 rounded" />
              <div className="h-3.5 w-40 bg-gray-100 rounded flex-1" />
              <div className="h-3.5 w-16 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="h-8 w-32 bg-gray-200 rounded mb-5" />
          <div className="h-12 w-full bg-gray-100 rounded-xl mb-4" />
          <div className="h-24 w-full bg-gray-50 rounded-xl mb-4" />
          <div className="h-12 w-full bg-gray-200 rounded-full" />
        </div>
      </div>
    </div>
  );
}