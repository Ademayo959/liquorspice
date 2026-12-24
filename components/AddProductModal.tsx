"use client";
import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

export default function AddProductModal({ isOpen, onClose, onSuccess }: Props) {
  const [name, setName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState("Cognac");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [visible, setVisible] = useState(true);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  function resetForm() {
    setName("");
    setSubtitle("");
    setCategory("Cognac");
    setPrice("");
    setStock("");
    setVisible(true);
    setFile(null);
    setPreview(null);
  }

  async function handleSubmit() {
    if (!name || !price || !stock) {
      toast.error("Please fill in name, price, and stock");
      return;
    }

    setIsLoading(true);
    try {
      let imageUrl = "";

      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        const uploadRes = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) throw new Error(uploadData.error || "Upload failed");
        imageUrl = uploadData.url;
      }

      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          subtitle,
          category,
          price: Number(price),
          stock: Number(stock),
          visible,
          image: imageUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create product");

      toast.success("Product added");
      resetForm();
      onSuccess();
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl w-full max-w-[520px] max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-[1.8rem] leading-none text-black">Add product</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-black text-xl">✕</button>
        </div>

        <div className="grid gap-4">
          {/* Image */}
          <div>
            <p className="text-[0.85rem] font-semibold text-black mb-2">Product image</p>
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden relative flex items-center justify-center shrink-0">
                {preview ? (
                  <Image src={preview} alt="Preview" fill className="object-cover" unoptimized />
                ) : (
                  <span className="text-gray-400 text-xs">No image</span>
                )}
              </div>
              <label className="border border-gray-200 rounded-lg px-4 py-2.5 text-[0.85rem] font-medium cursor-pointer hover:bg-gray-50">
                Choose file
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              </label>
            </div>
          </div>

          {/* Name + subtitle */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[0.85rem] font-semibold text-black mb-1.5">Name</p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Hennessy VS"
                className="border border-gray-200 rounded-lg h-11 w-full px-3 text-[0.9rem] outline-0"
              />
            </div>
            <div>
              <p className="text-[0.85rem] font-semibold text-black mb-1.5">Subtitle</p>
              <input
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. Cognac"
                className="border border-gray-200 rounded-lg h-11 w-full px-3 text-[0.9rem] outline-0"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <p className="text-[0.85rem] font-semibold text-black mb-1.5">Category</p>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-200 rounded-lg h-11 w-full px-3 text-[0.9rem] outline-0 bg-white"
            >
              <option>Cognac</option>
              <option>Tequila</option>
              <option>Whiskey</option>
              <option>Red wine</option>
              <option>White wine</option>
            </select>
          </div>

          {/* Price + stock */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[0.85rem] font-semibold text-black mb-1.5">Price (₦)</p>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="62000"
                className="border border-gray-200 rounded-lg h-11 w-full px-3 text-[0.9rem] outline-0"
              />
            </div>
            <div>
              <p className="text-[0.85rem] font-semibold text-black mb-1.5">Stock</p>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="10"
                className="border border-gray-200 rounded-lg h-11 w-full px-3 text-[0.9rem] outline-0"
              />
            </div>
          </div>

          {/* Visible */}
          <label className="flex items-center gap-2 text-[0.85rem] font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={visible}
              onChange={(e) => setVisible(e.target.checked)}
              className="accent-black"
            />
            Visible in shop
          </label>

          {/* Actions */}
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => { resetForm(); onClose(); }}
              className="flex-1 border border-gray-200 h-12 rounded-full text-[0.9rem] font-semibold text-black"
            >
              Cancel
            </button>
            <button
              disabled={isLoading}
              onClick={handleSubmit}
              className="flex-1 bg-black text-white h-12 rounded-full text-[0.9rem] font-semibold disabled:opacity-50"
            >
              {isLoading ? "Saving..." : "Save product"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}