"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import TinyHeader from "@/components/TinyHeader";
import Footer from "@/components/Footer";
import Image from "next/image";
import wineImg from "@/assets/winePic.png";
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

const categories = ["Wine", "Champagne", "Cognac", "Whisky", "Vodka", "Rum", "Brandy", "Tequila"];
const wineTypes = ["Red", "White", "Rosé"];

const fmt = (n: number) => `₦${n.toLocaleString()}`;

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  async function getProducts() {
    try {
      const response = await fetch("/api/products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error("Failed to load products");
        return;
      }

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
  }, []);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setSelectedTypes([]);
    setMinPrice("");
    setMaxPrice("");
  };

  const filteredProducts = products.filter((p) => {
    const catMatch =
      selectedCategories.length === 0 ||
      selectedCategories.some((c) => p.category.toLowerCase().includes(c.toLowerCase()));

    const typeMatch =
      selectedTypes.length === 0 ||
      selectedTypes.some((t) => p.subtitle.toLowerCase().includes(t.toLowerCase()));

    const price = p.price;
    const min = minPrice ? Number(minPrice) : 0;
    const max = maxPrice ? Number(maxPrice) : Infinity;
    const priceMatch = price >= min && price <= max;

    return catMatch && typeMatch && priceMatch;
  });

  return (
    <div>
      <TinyHeader />
      <Navbar />
      <div className="font-dmsans max-w-7xl mx-auto px-4 py-10">
        <p className="text-[0.8rem] text-gray-500">
          <Link href="/" className="underline">Home</Link> / Shop
        </p>

        <div className="flex items-end justify-between mt-6 mb-10 max-sm:flex-col max-sm:items-start max-sm:gap-4">
          <div>
            <p className="text-[0.85rem] uppercase tracking-widest font-semibold text-red-900 mb-2">
              // SHOP
            </p>
            <h1 className="text-[4rem] max-sm:text-[2.8rem] leading-[1.05] font-serif text-black font-[500]">
              All <span className="italic">drinks</span>
            </h1>
          </div>
          <p className="text-gray-600 text-[0.95rem] max-w-xs text-right max-sm:text-left">
            Wines, champagnes and spirits from our Lekki shop.
          </p>
        </div>

        {/* Mobile filter backdrop */}
        {isFilterOpen && (
          <div
            onClick={() => setIsFilterOpen(false)}
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          />
        )}

        {/* Main layout */}
        <div className="grid grid-cols-[240px_1fr] max-lg:grid-cols-1 gap-10">
          {/* Left sidebar — Filters (drawer on mobile) */}
          <div
            className={`h-fit bg-white max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:h-full max-lg:w-[280px] max-lg:p-6 max-lg:z-50 max-lg:overflow-y-auto max-lg:transition-transform max-lg:duration-200 ${
              isFilterOpen ? "max-lg:translate-x-0" : "max-lg:-translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
              <p className="font-serif text-[1.5rem] text-black">Filters</p>
              <div className="flex items-center gap-3">
                <p onClick={clearAll} className="text-[0.8rem] text-gray-600 underline cursor-pointer">
                  Clear all
                </p>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="lg:hidden text-gray-400 hover:text-black text-xl"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* CATEGORY */}
            <div className="py-5 border-b border-gray-200">
              <p className="text-[0.75rem] uppercase tracking-[0.15em] font-bold text-black mb-3">
                CATEGORY
              </p>
              <div className="grid gap-2.5">
                {categories.map((cat) => (
                  <div
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className="flex items-center gap-2.5 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => {}}
                      className="h-4 w-4 border border-gray-300 rounded accent-black cursor-pointer"
                    />
                    <p className="text-[0.9rem] text-gray-700">{cat}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* WINE TYPE */}
            <div className="py-5 border-b border-gray-200">
              <p className="text-[0.75rem] uppercase tracking-[0.15em] font-bold text-black mb-3">
                WINE TYPE
              </p>
              <div className="grid gap-2.5">
                {wineTypes.map((type) => (
                  <div
                    key={type}
                    onClick={() => toggleType(type)}
                    className="flex items-center gap-2.5 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={() => {}}
                      className="h-4 w-4 border border-gray-300 rounded accent-black cursor-pointer"
                    />
                    <p className="text-[0.9rem] text-gray-700">{type}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* PRICE */}
            <div className="py-5">
              <p className="text-[0.75rem] uppercase tracking-[0.15em] font-bold text-black mb-3">
                PRICE (₦)
              </p>
              <div className="flex gap-3">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="border border-gray-200 rounded-lg h-10 w-full px-3 text-[0.85rem] outline-0 placeholder:text-gray-400"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="border border-gray-200 rounded-lg h-10 w-full px-3 text-[0.85rem] outline-0 placeholder:text-gray-400"
                />
              </div>
            </div>
          </div>

          {/* Right side — Toolbar + Product Grid */}
          <div className="min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-200 max-sm:flex-col max-sm:items-start max-sm:gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={() => setIsFilterOpen(true)}
                  className="lg:hidden border border-gray-200 rounded-full px-4 py-2 text-[0.8rem] font-medium"
                >
                  Filters
                </button>
                <p className="text-[0.85rem] text-gray-500">
                  Showing {filteredProducts.length} drinks
                </p>

                {selectedCategories.map((cat) => (
                  <div
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1 text-[0.8rem] cursor-pointer"
                  >
                    <p>{cat}</p>
                    <span>×</span>
                  </div>
                ))}

                {selectedTypes.map((type) => (
                  <div
                    key={type}
                    onClick={() => toggleType(type)}
                    className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1 text-[0.8rem] cursor-pointer"
                  >
                    <p>{type}</p>
                    <span>×</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <p className="text-[0.85rem] text-gray-500">Sort by</p>
                <div className="border border-gray-200 rounded-full px-4 py-2 text-[0.85rem] flex items-center gap-2 cursor-pointer">
                  <p>Featured</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="h-3.5 w-3.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Product Grid or Skeleton */}
            {isLoadingProducts ? (
              <ShopSkeleton />
            ) : (
              <div className="grid grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-x-6 gap-y-10 mt-8">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="grid gap-3">
                    {/* Image card */}
                    <div className="relative bg-[#f5f5f5] rounded-2xl h-[320px] max-sm:h-[260px] flex items-center justify-center overflow-hidden">
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      ) : (
                        <Image
                          src={wineImg}
                          alt={product.name}
                          className="object-contain h-[75%] w-auto"
                        />
                      )}
                    </div>

                    {/* Info */}
                    <div>
                      <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gray-500">
                        {product.category}
                      </p>
                      <p className="font-serif text-[1.3rem] text-black leading-tight mt-1">
                        {product.name}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-1">
                      <p className="font-semibold text-[0.9rem] text-black">
                        {fmt(product.price)}
                      </p>
                      <div className="bg-black text-white rounded-full py-2.5 px-5 cursor-pointer hover:opacity-85 transition-opacity">
                        <p className="font-bold text-[0.8rem] tracking-wide">Add to bag</p>
                      </div>
                    </div>
                  </div>
                ))}

                {filteredProducts.length === 0 && (
                  <div className="col-span-full py-20 text-center text-gray-400 text-[0.9rem]">
                    No drinks match these filters.
                  </div>
                )}
              </div>
            )}

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-14">
              <div className="bg-black text-white h-9 w-9 rounded-full flex items-center justify-center text-[0.85rem] font-semibold cursor-pointer">
                <p>1</p>
              </div>
              <div className="border border-gray-200 text-black h-9 w-9 rounded-full flex items-center justify-center text-[0.85rem] cursor-pointer">
                <p>2</p>
              </div>
              <div className="border border-gray-200 text-black h-9 w-9 rounded-full flex items-center justify-center text-[0.85rem] cursor-pointer">
                <p>3</p>
              </div>
              <div className="border border-gray-200 text-black h-9 w-9 rounded-full flex items-center justify-center text-[0.85rem] cursor-pointer">
                <p>→</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function ShopSkeleton() {
  return (
    <div className="grid grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-x-6 gap-y-10 mt-8 animate-pulse">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="grid gap-3">
          <div className="bg-gray-200 rounded-2xl h-[320px] max-sm:h-[260px]" />
          <div className="h-3 w-20 bg-gray-100 rounded" />
          <div className="h-5 w-40 bg-gray-200 rounded" />
          <div className="flex items-center justify-between mt-1">
            <div className="h-4 w-20 bg-gray-200 rounded" />
            <div className="h-9 w-28 bg-gray-200 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}