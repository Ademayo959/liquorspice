"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/logo.png";
import AdminProducts from "@/components/AdminProducts";
import AdminOrders from "@/components/AdminOrders";

type Tab =
  | "overview" | "orders" | "products" | "stock"
  | "customers" | "delivery" | "messages" | "homepage" | "settings";

const NAV: { key: Tab; label: string; badge?: number }[] = [
  { key: "overview", label: "Overview" },
  { key: "orders", label: "Orders", badge: 3 },
  { key: "products", label: "Products" },
  { key: "stock", label: "Stock" },
  { key: "customers", label: "Customers" },
  { key: "delivery", label: "Delivery" },
  { key: "messages", label: "Messages" },
  { key: "homepage", label: "Homepage" },
  { key: "settings", label: "Settings" },
];

export default function AdminPage() {
  const [active, setActive] = useState<Tab>("products");

  return (
    <div className="flex h-screen bg-[#F7F7F5] font-dmsans">
      {/* Sidebar */}
      <aside className="w-[260px] bg-white border-r border-gray-100 flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <Image src={logo} alt="Liquor Spice" className="h-10 w-10 object-contain" />
            <span className="text-[0.75rem] font-semibold tracking-[0.15em] text-gray-500">ADMIN</span>
          </div>

          <nav className="grid gap-1">
            {NAV.map(({ key, label, badge }) => {
              const isActive = active === key;
              return (
                <button
                  key={key}
                  onClick={() => setActive(key)}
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
          <Link href="/shop" className="flex items-center gap-2 px-4 py-3 text-gray-600 hover:text-black text-[0.9rem] font-medium">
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
      <main className="flex-1 overflow-y-auto">
        {active === "products" && <AdminProducts />}
        {active === "overview" && <Placeholder title="Overview" />}
        {active === "orders" && <AdminOrders />}
        {active === "stock" && <Placeholder title="Stock" />}
        {active === "customers" && <Placeholder title="Customers" />}
        {active === "delivery" && <Placeholder title="Delivery" />}
        {active === "messages" && <Placeholder title="Messages" />}
        {active === "homepage" && <Placeholder title="Homepage" />}
        {active === "settings" && <Placeholder title="Settings" />}
      </main>
    </div>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="p-10">
      <h1 className="font-serif text-[2.4rem] leading-none text-black">{title}</h1>
      <p className="text-gray-500 text-[0.9rem] mt-2">Coming soon.</p>
    </div>
  );
}