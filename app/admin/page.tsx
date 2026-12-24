"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/logo.png";
import AdminProducts from "@/components/AdminProducts";
import AdminDelivery from "@/components/AdminDelivery";
import AdminStock from "@/components/AdminStock";
import AdminOrders from "@/components/AdminOrders";

type Tab =
  | "overview" | "orders" | "products" | "stock"
  | "customers" | "delivery" | "settings";

const NAV: { key: Tab; label: string; badge?: number }[] = [
  { key: "overview", label: "Overview" },
  { key: "orders", label: "Orders", badge: 3 },
  { key: "products", label: "Products" },
  { key: "stock", label: "Stock" },
  { key: "customers", label: "Customers" },
  { key: "delivery", label: "Delivery" },
  { key: "settings", label: "Settings" },
];

export default function AdminPage() {
  const [active, setActive] = useState<Tab>("products");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function selectTab(tab: Tab) {
    setActive(tab);
    setIsMenuOpen(false);
  }

  return (
    <div className="flex h-screen bg-[#F7F7F5] font-dmsans overflow-hidden">
      {/* Mobile backdrop */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-[260px] bg-white border-r border-gray-100 flex flex-col justify-between p-6 z-40 transition-transform duration-200 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 shrink-0`}
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Image src={logo} alt="Liquor Spice" className="h-10 w-10 object-contain" />
              <span className="text-[0.75rem] font-semibold tracking-[0.15em] text-gray-500">ADMIN</span>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="md:hidden text-gray-400 hover:text-black text-xl"
            >
              ✕
            </button>
          </div>

          <nav className="grid gap-1">
            {NAV.map(({ key, label, badge }) => {
              const isActive = active === key;
              return (
                <button
                  key={key}
                  onClick={() => selectTab(key)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-left transition-colors ${
                    isActive ? "bg-black text-white" : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {/* icon for {label} */}
                    <span className="text-[0.9rem] font-medium">{label}</span>
                  </span>
                  {badge && (
                    <span className="bg-[#7a1f2b] text-white text-[0.7rem] font-semibold rounded-full px-2 py-0.5">
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div>
          <Link
            href="/shop"
            className="flex items-center gap-2 px-4 py-3 text-gray-600 hover:text-black text-[0.9rem] font-medium"
          >
            {/* arrow icon */}
            View shop
          </Link>
          <div className="border-t border-gray-100 pt-4 mt-2 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-black text-white flex items-center justify-center text-[0.8rem] font-semibold">
              LS
            </div>
            <div>
              <p className="text-[0.85rem] font-semibold text-black">Shop owner</p>
              <p className="text-[0.75rem] text-gray-500">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Right side */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 shrink-0">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="h-10 w-10 rounded-xl border border-gray-200 flex items-center justify-center text-black"
            aria-label="Open menu"
          >
            ☰
          </button>
          <div className="flex items-center gap-2">
            <Image src={logo} alt="Liquor Spice" className="h-8 w-8 object-contain" />
            <span className="text-[0.7rem] font-semibold tracking-[0.15em] text-gray-500">ADMIN</span>
          </div>
          <div className="w-10" />
        </div>

        <main className="flex-1 overflow-y-auto">
          {active === "products" && <AdminProducts />}
          {active === "overview" && <Placeholder title="Overview" />}
          {active === "orders" && <AdminOrders />}
          {active === "stock" && <AdminStock />}
          {active === "customers" && <Placeholder title="Customers" />}
          {active === "delivery" && <AdminDelivery />}
          {active === "settings" && <Placeholder title="Settings" />}
        </main>
      </div>
    </div>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="p-6 md:p-10">
      <h1 className="font-serif text-[2.2rem] md:text-[2.4rem] leading-none text-black">{title}</h1>
      <p className="text-gray-500 text-[0.9rem] mt-2">Coming soon.</p>
    </div>
  );
}