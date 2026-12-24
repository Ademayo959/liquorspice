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

const SAMPLE: Product[] = [
  { id: "1", name: "Hennessy Very Special", subtitle: "Cognac", category: "Cognac", price: 62000, stock: 2, visible: true, image: "/products/hennessy.png" },
  { id: "2", name: "Casamigos Blanco", subtitle: "Tequila", category: "Tequila", price: 58000, stock: 9, visible: true, image: "/products/casamigos.png" },
  { id: "3", name: "Don Julio Reposado", subtitle: "Tequila", category: "Tequila", price: 70000, stock: 6, visible: true, image: "/products/donjulio.png" },
  { id: "4", name: "Jameson Irish Whiskey", subtitle: "Whiskey", category: "Whiskey", price: 32000, stock: 18, visible: true, image: "/products/jameson.png" },
  { id: "5", name: "Ornellaia 2007", subtitle: "Bolgheri Superiore", category: "Red wine", price: 285000, stock: 4, visible: true, image: "/products/ornellaia.png" },
  { id: "6", name: "Chardonnay", subtitle: "Indicazione Geografica Protetta", category: "White wine", price: 18500, stock: 12, visible: true, image: "/products/chardonnay.png" },
  { id: "7", name: "Costero Sauvignon Blanc 2024", subtitle: "Valle de Colchagua, Chile", category: "White wine", price: 24000, stock: 3, visible: true, image: "/products/costero.png" },
  { id: "8", name: "Rafael Cordioli", subtitle: "Red wine", category: "Red wine", price: 32000, stock: 0, visible: false, image: "/products/rafael.png" },
];

const fmt = (n: number) => `₦${n.toLocaleString()}`;

export default function AdminProducts() {
  //fetching the products
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  async function getProducts() {
    try {
      const response = await fetch("/api/admin/products", {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      })
      const data = await response.json()
      if (!response.ok) {
        toast.error("Failed to load products")
        return
      }

      // Map DB column names to your Product type
      setProducts(
        data.products.map((p: any) => ({
          id: p.id,
          name: p.name,
          subtitle: p.subtitle ?? "",
          category: p.category,
          price: Number(p.price),
          stock: p.stock,
          visible: p.visible,
          image: p.image_url ?? "",
        }))
      );
    } catch (err) {
      console.error(err);
      toast.error("Could not load products");
    } finally {
      setIsLoadingProducts(false);
    }
  }
  useEffect(() => {
    getProducts();
  }, [])


  const [isAddOpen, setIsAddOpen] = useState(false);
  //const [products, setProducts] = useState<Product[]>(SAMPLE);
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id: string) =>
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, visible: !p.visible } : p)));

  const visibleCount = products.filter((p) => p.visible).length;
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= 4).length;
  const outOfStock = products.filter((p) => p.stock === 0).length;

  return (
    <div className="p-10 max-w-[1200px] mx-auto">
      {/* Header row */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-serif text-[2.4rem] leading-none text-black">Products</h1>
          <p className="text-gray-500 text-[0.9rem] mt-2">Add, edit and organise what you sell</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 h-11 w-[340px]">
            {/* search icon */}
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search orders, products, customers"
              className="text-[0.85rem] outline-0 flex-1 placeholder:text-gray-400"
            />
          </div>
          <span className="bg-[#EDE9FE] text-[#5B21B6] text-[0.75rem] font-medium rounded-full px-3 py-2">
            ● Sample data
          </span>
          <button className="h-11 w-11 rounded-full bg-white border border-gray-200 flex items-center justify-center">
            {/* bell icon */}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-4">
        <button className="bg-black text-white text-[0.85rem] font-medium rounded-full px-4 py-2">
          All {products.length}
        </button>
        <button className="text-gray-500 text-[0.85rem] font-medium px-4 py-2">Visible {visibleCount}</button>
        <button className="text-gray-500 text-[0.85rem] font-medium px-4 py-2">Hidden {products.length - visibleCount}</button>
        <button className="text-gray-500 text-[0.85rem] font-medium px-4 py-2">Low stock {lowStock}</button>
        <button className="text-gray-500 text-[0.85rem] font-medium px-4 py-2">Out of stock {outOfStock}</button>
        <button className="text-gray-500 text-[0.85rem] font-medium px-4 py-2">Archived 0</button>
      </div>

      {/* Filters + Add */}
      <div className="flex items-center gap-3 mb-6">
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

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <p className="text-gray-500 text-[0.8rem]">Select products to hide or archive them in bulk.</p>
          <button className="text-[0.8rem] font-semibold text-black">Export CSV</button>
        </div>

        <table className="w-full">
          <thead>
            <tr className="text-gray-500 text-[0.7rem] tracking-wider uppercase border-b border-gray-100">
              <th className="text-left py-3 pl-6 w-10"></th>
              <th className="text-left py-3">Product</th>
              <th className="text-left py-3">Category</th>
              <th className="text-left py-3">Price</th>
              <th className="text-left py-3">Stock</th>
              <th className="text-left py-3">Visible</th>
              <th className="text-right py-3 pr-6"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-gray-50 last:border-0">
                <td className="pl-6 py-4">
                  <input type="checkbox" className="h-4 w-4 rounded border-gray-300" />
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-gray-100 overflow-hidden relative">
                      <Image src={p.image} alt={p.name} fill className="object-cover" />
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
                  <Toggle on={p.visible} onChange={() => toggle(p.id)} />
                </td>
                <td className="py-4 pr-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button className="text-[0.85rem] font-semibold text-black">Edit</button>
                    <button className="h-8 w-8 rounded-full border border-gray-200 flex items-center justify-center">
                      {/* more icon */}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-gray-500 text-[0.8rem] mt-4">
        Showing {filtered.length} of {products.length} products. "Archive" hides a product but keeps its order history.
      </p>

      <AddProductModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onSuccess={() => { }} />
    </div>
  );
}

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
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