"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

type Product = {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  stock: number;
  visible: boolean;
  image_url: string | null;
  created_at?: string;
};

export default function AdminStock() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | "In stock" | "Low stock" | "Out of stock">("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [adjustAmount, setAdjustAmount] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);

  async function loadProducts() {
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to load");
      setProducts(data.products);
      if (data.products[0] && !selectedId) {
        setSelectedId(data.products[0].id);
      }
    } catch (err) {
      toast.error("Could not load products");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const selected = products.find((p) => p.id === selectedId) ?? null;

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "All" ||
      (filter === "In stock" && p.stock > 4) ||
      (filter === "Low stock" && p.stock > 0 && p.stock <= 4) ||
      (filter === "Out of stock" && p.stock === 0);
    return matchesSearch && matchesFilter;
  });

  async function quickAdjust(product: Product, delta: number) {
    const newStock = Math.max(0, product.stock + delta);
    try {
      const res = await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: product.id,
          name: product.name,
          subtitle: product.subtitle,
          category: product.category,
          price: product.price,
          stock: newStock,
          visible: product.visible,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, stock: data.product.stock } : p))
      );
    } catch {
      toast.error("Could not update stock");
    }
  }

  async function handleSaveAdjustment() {
    if (!selected) return;
    const delta = Number(adjustAmount);
    if (isNaN(delta) || delta === 0) {
      toast.error("Enter a non-zero change");
      return;
    }
    const newStock = Math.max(0, selected.stock + delta);

    setIsSaving(true);
    try {
      const res = await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selected.id,
          name: selected.name,
          subtitle: selected.subtitle,
          category: selected.category,
          price: selected.price,
          stock: newStock,
          visible: selected.visible,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");

      setProducts((prev) =>
        prev.map((p) => (p.id === selected.id ? { ...p, stock: data.product.stock } : p))
      );
      setAdjustAmount("");
      toast.success("Stock updated");
    } catch {
      toast.error("Could not update stock");
    } finally {
      setIsSaving(false);
    }
  }

  const totalUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 4).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;

  const previewStock = selected
    ? Math.max(0, selected.stock + (Number(adjustAmount) || 0))
    : 0;

  if (isLoading) {
    return <StockSkeleton />;
  }

  return (
    <div className="p-4 sm:p-6 md:p-10 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="font-serif text-[2rem] md:text-[2.4rem] leading-none text-black">Stock</h1>
          <p className="text-gray-500 text-[0.9rem] mt-2">Know what is on your shelves</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 h-11 w-full sm:w-[300px] md:w-[340px]">
            {/* search icon */}
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="text-[0.85rem] outline-0 flex-1 placeholder:text-gray-400"
            />
          </div>
          <span className="bg-[#EDE9FE] text-[#5B21B6] text-[0.75rem] font-medium rounded-full px-3 py-2">
            ● Live data
          </span>
          <button className="h-11 w-11 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0">
            {/* bell icon */}
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        <StatCard label="Products tracked" value={products.length} sub="Visible and hidden" />
        <StatCard label="Units in stock" value={totalUnits} sub="Across all products" />
        <StatCard label="Low stock" value={lowStockCount} sub="At or below the alert level" />
        <StatCard label="Out of stock" value={outOfStockCount} sub="Not available to buy" />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
        {(["All", "In stock", "Low stock", "Out of stock"] as const).map((label) => (
          <button
            key={label}
            onClick={() => setFilter(label)}
            className={`text-[0.85rem] font-medium px-4 py-2 rounded-full transition-colors shrink-0 ${
              filter === label ? "bg-black text-white" : "text-gray-500 hover:text-black"
            }`}
          >
            {label} {countFor(label, products)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        {/* Table */}
        <div className="min-w-0">
          <div className="bg-white rounded-2xl border border-gray-100 overflow-x-auto">
            <table className="w-full min-w-[620px]">
              <thead>
                <tr className="text-gray-500 text-[0.7rem] tracking-wider uppercase border-b border-gray-100">
                  <th className="text-left py-3 pl-6">Product</th>
                  <th className="text-left py-3">In stock</th>
                  <th className="text-left py-3">Status</th>
                  <th className="text-left py-3">Updated</th>
                  <th className="text-right py-3 pr-6"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedId(p.id)}
                    className={`border-b border-gray-50 last:border-0 cursor-pointer transition-colors ${
                      p.id === selectedId ? "bg-[#F7F5F0]" : "hover:bg-gray-50"
                    }`}
                  >
                    <td className="py-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl bg-gray-100 overflow-hidden relative shrink-0">
                          {p.image_url && (
                            <Image
                              src={p.image_url}
                              alt={p.name}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          )}
                        </div>
                        <div>
                          <p className="text-[0.9rem] font-semibold text-black">{p.name}</p>
                          <p className="text-[0.8rem] text-gray-500">{p.subtitle || p.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-full px-2 py-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            quickAdjust(p, -1);
                          }}
                          className="h-6 w-6 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500"
                        >
                          −
                        </button>
                        <span className="text-[0.85rem] font-semibold text-black w-6 text-center">
                          {p.stock}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            quickAdjust(p, 1);
                          }}
                          className="h-6 w-6 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="py-4">
                      <StockStatus stock={p.stock} />
                    </td>
                    <td className="py-4 text-[0.85rem] text-gray-500">
                      {p.created_at ? formatDate(p.created_at) : "—"}
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(p.id);
                        }}
                        className="text-[0.85rem] font-semibold text-black"
                      >
                        Adjust
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-gray-400 text-[0.85rem]">
                      No products match this filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-[0.8rem] mt-4">
            Stock goes down automatically when an order is paid. Use the + and − buttons for quick fixes, or Adjust to set a new level.
          </p>
        </div>

        {/* Right: Adjust stock */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-serif text-[1.8rem] leading-none text-black mb-4">Adjust stock</h2>

          {selected ? (
            <>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-12 w-12 rounded-xl bg-gray-100 overflow-hidden relative shrink-0">
                  {selected.image_url && (
                    <Image
                      src={selected.image_url}
                      alt={selected.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  )}
                </div>
                <div>
                  <p className="text-[0.9rem] font-semibold text-black">{selected.name}</p>
                  <p className="text-[0.8rem] text-gray-500">
                    Currently in stock: <span className="font-semibold text-black">{selected.stock}</span>
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-[0.85rem] font-semibold text-black mb-1.5">Change</p>
                <div className="flex items-center border border-gray-200 rounded-xl h-12 px-4 gap-2">
                  <input
                    value={adjustAmount}
                    onChange={(e) => setAdjustAmount(e.target.value)}
                    type="number"
                    placeholder="+12"
                    className="outline-0 text-[0.95rem] flex-1"
                  />
                  <span className="text-gray-500 text-[0.85rem]">units</span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-5 flex items-center justify-between">
                <p className="text-[0.85rem] text-gray-600">New stock level</p>
                <p className="text-[1.4rem] font-serif text-black">{previewStock}</p>
              </div>

              <button
                disabled={isSaving}
                onClick={handleSaveAdjustment}
                className="w-full bg-black text-white h-12 rounded-full text-[0.9rem] font-semibold disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save adjustment"}
              </button>
            </>
          ) : (
            <p className="text-gray-500 text-[0.85rem]">Select a product to adjust its stock.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function countFor(label: string, products: Product[]) {
  if (label === "All") return products.length;
  if (label === "In stock") return products.filter((p) => p.stock > 4).length;
  if (label === "Low stock") return products.filter((p) => p.stock > 0 && p.stock <= 4).length;
  if (label === "Out of stock") return products.filter((p) => p.stock === 0).length;
  return 0;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = d.toDateString() === yesterday.toDateString();

  const time = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
  if (sameDay) return `Today, ${time}`;
  if (isYesterday) return "Yesterday";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}

function StatCard({ label, value, sub }: { label: string; value: number; sub: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <p className="text-gray-500 text-[0.75rem] font-medium">{label}</p>
      <p className="font-serif text-[2rem] leading-none text-black mt-2">{value}</p>
      <p className="text-gray-500 text-[0.75rem] mt-1">{sub}</p>
    </div>
  );
}

function StockStatus({ stock }: { stock: number }) {
  if (stock === 0) {
    return (
      <span className="inline-flex items-center gap-1 bg-[#FEE2E2] text-[#B91C1C] text-[0.7rem] font-semibold rounded-full px-2.5 py-1 whitespace-nowrap">
        ● Out of stock
      </span>
    );
  }
  if (stock <= 4) {
    return (
      <span className="inline-flex items-center gap-1 bg-[#FEF3C7] text-[#92400E] text-[0.7rem] font-semibold rounded-full px-2.5 py-1 whitespace-nowrap">
        ● Low stock
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] text-[#166534] text-[0.7rem] font-semibold rounded-full px-2.5 py-1 whitespace-nowrap">
      ● In stock
    </span>
  );
}

function StockSkeleton() {
  return (
    <div className="p-4 sm:p-6 md:p-10 max-w-[1400px] mx-auto animate-pulse">
      <div className="h-9 w-32 bg-gray-200 rounded mb-6" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="h-3 w-24 bg-gray-100 rounded mb-3" />
            <div className="h-8 w-12 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 grid gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-gray-200" />
              <div className="grid gap-2 flex-1">
                <div className="h-3.5 w-40 bg-gray-200 rounded" />
                <div className="h-3 w-24 bg-gray-100 rounded" />
              </div>
              <div className="h-8 w-24 bg-gray-100 rounded-full" />
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="h-8 w-36 bg-gray-200 rounded mb-5" />
          <div className="h-12 w-full bg-gray-100 rounded-xl mb-4" />
          <div className="h-16 w-full bg-gray-50 rounded-xl mb-4" />
          <div className="h-12 w-full bg-gray-200 rounded-full" />
        </div>
      </div>
    </div>
  );
}