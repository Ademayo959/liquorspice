"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import AddProductModal from "./AddProductModal";
import toast from "react-hot-toast";

type Product = {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  stock: number;
  visible: boolean;
  image: string;
};

const fmt = (n: number) => `₦${n.toLocaleString()}`;

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Edit panel state
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editSubtitle, setEditSubtitle] = useState("");
  const [editCategory, setEditCategory] = useState("Cognac");
  const [editPrice, setEditPrice] = useState("");
  const [editStock, setEditStock] = useState("");
  const [editVisible, setEditVisible] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  async function getProducts() {
    setIsLoadingProducts(true);
    try {
      const response = await fetch("/api/admin/products", { method: "GET" });
      const data = await response.json();
      if (!response.ok) {
        toast.error("Failed to load products");
        return;
      }
      const mapped = data.products.map((p: any) => ({
        id: p.id,
        name: p.name,
        subtitle: p.subtitle ?? "",
        category: p.category,
        price: Number(p.price),
        stock: p.stock,
        visible: p.visible,
        image: p.image_url ?? "",
      }));
      setProducts(mapped);
      if (mapped[0] && !selectedId) populateEdit(mapped[0]);
    } catch (err) {
      console.error(err);
      toast.error("Could not load products");
    } finally {
      setIsLoadingProducts(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  function populateEdit(p: Product) {
    setSelectedId(p.id);
    setEditName(p.name);
    setEditSubtitle(p.subtitle);
    setEditCategory(p.category);
    setEditPrice(String(p.price));
    setEditStock(String(p.stock));
    setEditVisible(p.visible);
  }

  async function toggleVisible(p: Product) {
    try {
      const res = await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: p.id,
          name: p.name,
          subtitle: p.subtitle,
          category: p.category,
          price: p.price,
          stock: p.stock,
          visible: !p.visible,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setProducts((prev) =>
        prev.map((item) =>
          item.id === p.id ? { ...item, visible: data.product.visible } : item
        )
      );
      if (p.id === selectedId) setEditVisible(data.product.visible);
    } catch {
      toast.error("Could not update visibility");
    }
  }

  async function handleSaveEdit() {
    if (!selectedId) return;
    if (!editName.trim()) {
      toast.error("Product name is required");
      return;
    }
    setIsSaving(true);
    try {
      const res = await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedId,
          name: editName.trim(),
          subtitle: editSubtitle.trim(),
          category: editCategory,
          price: Number(editPrice) || 0,
          stock: Number(editStock) || 0,
          visible: editVisible,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");

      setProducts((prev) =>
        prev.map((p) =>
          p.id === selectedId
            ? {
                ...p,
                name: data.product.name,
                subtitle: data.product.subtitle ?? "",
                category: data.product.category,
                price: Number(data.product.price),
                stock: data.product.stock,
                visible: data.product.visible,
              }
            : p
        )
      );
      toast.success("Product updated");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save");
    } finally {
      setIsSaving(false);
    }
  }

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const visibleCount = products.filter((p) => p.visible).length;
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= 4).length;
  const outOfStock = products.filter((p) => p.stock === 0).length;

  const selected = products.find((p) => p.id === selectedId) ?? null;

  return (
    <div className="p-6 md:p-10 max-w-[1400px] mx-auto">
      {/* Header row */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div>
          <h1 className="font-serif text-[2.2rem] md:text-[2.4rem] leading-none text-black">Products</h1>
          <p className="text-gray-500 text-[0.9rem] mt-2">Add, edit and organise what you sell</p>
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
          <button className="h-11 w-11 rounded-full bg-white border border-gray-200 flex items-center justify-center">
            {/* bell icon */}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1">
        <button className="bg-black text-white text-[0.85rem] font-medium rounded-full px-4 py-2 shrink-0">
          All {products.length}
        </button>
        <button className="text-gray-500 text-[0.85rem] font-medium px-4 py-2 shrink-0">Visible {visibleCount}</button>
        <button className="text-gray-500 text-[0.85rem] font-medium px-4 py-2 shrink-0">Hidden {products.length - visibleCount}</button>
        <button className="text-gray-500 text-[0.85rem] font-medium px-4 py-2 shrink-0">Low stock {lowStock}</button>
        <button className="text-gray-500 text-[0.85rem] font-medium px-4 py-2 shrink-0">Out of stock {outOfStock}</button>
      </div>

      {/* Filters + Add */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <button className="bg-white border border-gray-200 rounded-xl px-4 h-11 text-[0.85rem] font-medium flex items-center gap-2">
          All categories {/* chevron icon */}
        </button>
        <button className="bg-white border border-gray-200 rounded-xl px-4 h-11 text-[0.85rem] font-medium flex items-center gap-2">
          Newest first {/* chevron icon */}
        </button>
        <button
          onClick={() => setIsAddOpen(true)}
          className="bg-black text-white rounded-xl px-5 h-11 text-[0.85rem] font-semibold flex items-center gap-2"
        >
          {/* plus icon */} Add product
        </button>
      </div>

      {isLoadingProducts ? (
        <SkeletonLoader />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
          {/* Left: Table */}
          <div>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="text-gray-500 text-[0.7rem] tracking-wider uppercase border-b border-gray-100">
                    <th className="text-left py-3 pl-6">Product</th>
                    <th className="text-left py-3">Category</th>
                    <th className="text-left py-3">Price</th>
                    <th className="text-left py-3">Stock</th>
                    <th className="text-left py-3">Visible</th>
                    <th className="text-right py-3 pr-6"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      onClick={() => populateEdit(p)}
                      className={`border-b border-gray-50 last:border-0 cursor-pointer transition-colors ${
                        p.id === selectedId ? "bg-[#F7F5F0]" : "hover:bg-gray-50"
                      }`}
                    >
                      <td className="py-4 pl-6">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-xl bg-gray-100 overflow-hidden relative shrink-0">
                            {p.image && (
                              <Image src={p.image} alt={p.name} fill className="object-cover" unoptimized />
                            )}
                          </div>
                          <div>
                            <p className="text-[0.9rem] font-semibold text-black">{p.name}</p>
                            <p className="text-[0.8rem] text-gray-500">{p.subtitle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-[0.85rem] text-gray-700">{p.category}</td>
                      <td className="py-4 text-[0.9rem] font-semibold text-black">{fmt(p.price)}</td>
                      <td className="py-4 text-[0.9rem] font-medium text-black">
                        <span className="mr-2">{p.stock}</span>
                        {p.stock === 0 && (
                          <span className="bg-[#FEE2E2] text-[#B91C1C] text-[0.7rem] font-semibold rounded-full px-2 py-0.5">
                            ● Out of stock
                          </span>
                        )}
                        {p.stock > 0 && p.stock <= 4 && (
                          <span className="bg-[#FEF3C7] text-[#92400E] text-[0.7rem] font-semibold rounded-full px-2 py-0.5">
                            ● Low stock
                          </span>
                        )}
                      </td>
                      <td className="py-4">
                        <Toggle on={p.visible} onChange={(e) => { e.stopPropagation(); toggleVisible(p); }} />
                      </td>
                      <td className="py-4 pr-6 text-right">
                        <button
                          onClick={(e) => { e.stopPropagation(); populateEdit(p); }}
                          className="text-[0.85rem] font-semibold text-black"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-gray-400 text-[0.85rem]">
                        No products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="text-gray-500 text-[0.8rem] mt-4">
              Showing {filtered.length} of {products.length} products.
            </p>
          </div>

          {/* Right: Edit panel */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-serif text-[1.8rem] leading-none text-black mb-5">Edit product</h2>

            {selected ? (
              <div className="grid gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-xl bg-gray-100 overflow-hidden relative shrink-0">
                    {selected.image && (
                      <Image src={selected.image} alt={selected.name} fill className="object-cover" unoptimized />
                    )}
                  </div>
                  <div>
                    <p className="text-[0.9rem] font-semibold text-black">{selected.name}</p>
                    <p className="text-[0.8rem] text-gray-500">{selected.category}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[0.85rem] font-semibold text-black mb-1.5">Name</p>
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="border border-gray-200 rounded-xl h-11 w-full px-3 text-[0.9rem] outline-0"
                  />
                </div>

                <div>
                  <p className="text-[0.85rem] font-semibold text-black mb-1.5">Subtitle</p>
                  <input
                    value={editSubtitle}
                    onChange={(e) => setEditSubtitle(e.target.value)}
                    className="border border-gray-200 rounded-xl h-11 w-full px-3 text-[0.9rem] outline-0"
                  />
                </div>

                <div>
                  <p className="text-[0.85rem] font-semibold text-black mb-1.5">Category</p>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="border border-gray-200 rounded-xl h-11 w-full px-3 text-[0.9rem] outline-0 bg-white"
                  >
                    <option>Cognac</option>
                    <option>Tequila</option>
                    <option>Whiskey</option>
                    <option>Red wine</option>
                    <option>White wine</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[0.85rem] font-semibold text-black mb-1.5">Price (₦)</p>
                    <input
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      className="border border-gray-200 rounded-xl h-11 w-full px-3 text-[0.9rem] outline-0"
                    />
                  </div>
                  <div>
                    <p className="text-[0.85rem] font-semibold text-black mb-1.5">Stock</p>
                    <input
                      type="number"
                      value={editStock}
                      onChange={(e) => setEditStock(e.target.value)}
                      className="border border-gray-200 rounded-xl h-11 w-full px-3 text-[0.9rem] outline-0"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <div>
                    <p className="text-[0.85rem] font-semibold text-black">Visible</p>
                    <p className="text-[0.75rem] text-gray-500">Hidden products won't show in shop.</p>
                  </div>
                  <Toggle on={editVisible} onChange={() => setEditVisible((v) => !v)} />
                </div>

                <button
                  disabled={isSaving}
                  onClick={handleSaveEdit}
                  className="bg-black text-white h-12 rounded-full text-[0.9rem] font-semibold disabled:opacity-50 mt-2"
                >
                  {isSaving ? "Saving..." : "Save changes"}
                </button>
              </div>
            ) : (
              <p className="text-gray-500 text-[0.85rem]">Select a product to edit.</p>
            )}
          </div>
        </div>
      )}

      <AddProductModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSuccess={() => {
          setIsAddOpen(false);
          getProducts();
        }}
      />
    </div>
  );
}

function Toggle({ on, onChange }: { on: boolean; onChange: (e: React.MouseEvent) => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative h-6 w-11 rounded-full transition-colors ${on ? "bg-black" : "bg-gray-300"}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`}
      />
    </button>
  );
}

function SkeletonLoader() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start animate-pulse">
      {/* Left table skeleton */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="grid gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between gap-4 py-2">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-gray-200" />
                <div className="grid gap-2">
                  <div className="h-3.5 w-36 bg-gray-200 rounded" />
                  <div className="h-3 w-24 bg-gray-100 rounded" />
                </div>
              </div>
              <div className="h-3.5 w-16 bg-gray-100 rounded" />
              <div className="h-3.5 w-20 bg-gray-200 rounded" />
              <div className="h-6 w-11 bg-gray-200 rounded-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Right edit panel skeleton */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="h-8 w-40 bg-gray-200 rounded mb-6" />
        <div className="grid gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="grid gap-2">
              <div className="h-3 w-20 bg-gray-100 rounded" />
              <div className="h-11 w-full bg-gray-100 rounded-xl" />
            </div>
          ))}
          <div className="h-12 w-full bg-gray-200 rounded-full mt-2" />
        </div>
      </div>
    </div>
  );
}