"use client";
import { useState } from "react";
import Image from "next/image";

type OrderStatus = "Paid" | "Preparing" | "Out for delivery" | "Delivered" | "Cancelled";

type OrderItem = {
  name: string;
  subtitle: string;
  price: number;
  image: string;
};

type Order = {
  id: string;
  customer: string;
  total: number;
  status: OrderStatus;
  date: string;
  time?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  deliveryZone: string;
  phone: string;
  address: string;
  paymentMethod: string;
  paymentRef: string;
};

const SAMPLE_ORDERS: Order[] = [
  {
    id: "LS-1042",
    customer: "Adaeze Nwosu",
    total: 142500,
    status: "Paid",
    date: "Today,",
    time: "10:24",
    subtotal: 132000,
    deliveryFee: 10500,
    deliveryZone: "Lekki / Ajah",
    phone: "0801 234 5678",
    address: "12 Admiralty Way, Lekki Phase 1, Lagos",
    paymentMethod: "Paystack · card",
    paymentRef: "Ref: ps_8f2k9d3x1q",
    items: [
      { name: "Don Julio Reposado", subtitle: "Tequila · Qty 1", price: 70000, image: "/products/donjulio.png" },
      { name: "Hennessy Very Special", subtitle: "Cognac · Qty 1", price: 62000, image: "/products/hennessy.png" },
    ],
  },
  {
    id: "LS-1041",
    customer: "Tunde Bakare",
    total: 68000,
    status: "Preparing",
    date: "Today,",
    time: "09:51",
    subtotal: 58000,
    deliveryFee: 10000,
    deliveryZone: "Ikeja",
    phone: "0802 345 6789",
    address: "24 Allen Avenue, Ikeja, Lagos",
    paymentMethod: "Paystack · card",
    paymentRef: "Ref: ps_3a7m2c9v4n",
    items: [
      { name: "Casamigos Blanco", subtitle: "Tequila · Qty 1", price: 58000, image: "/products/casamigos.png" },
    ],
  },
  {
    id: "LS-1040",
    customer: "Chioma Eze",
    total: 215000,
    status: "Out for delivery",
    date: "Yesterday",
    subtotal: 205000,
    deliveryFee: 10000,
    deliveryZone: "Victoria Island",
    phone: "0803 456 7890",
    address: "5 Adeola Odeku Street, Victoria Island, Lagos",
    paymentMethod: "Paystack · transfer",
    paymentRef: "Ref: ps_9b4x1m6k2p",
    items: [
      { name: "Ornellaia 2007", subtitle: "Red wine · Qty 1", price: 285000, image: "/products/ornellaia.png" },
    ],
  },
  {
    id: "LS-1039",
    customer: "Ibrahim Sule",
    total: 38000,
    status: "Delivered",
    date: "Yesterday",
    subtotal: 32000,
    deliveryFee: 6000,
    deliveryZone: "Yaba",
    phone: "0805 567 8901",
    address: "18 Herbert Macaulay Way, Yaba, Lagos",
    paymentMethod: "Paystack · card",
    paymentRef: "Ref: ps_2d8j5f1q7w",
    items: [
      { name: "Jameson Irish Whiskey", subtitle: "Whiskey · Qty 1", price: 32000, image: "/products/jameson.png" },
    ],
  },
  {
    id: "LS-1038",
    customer: "Funke Adeyemi",
    total: 96500,
    status: "Delivered",
    date: "12 Dec",
    subtotal: 90000,
    deliveryFee: 6500,
    deliveryZone: "Surulere",
    phone: "0806 678 9012",
    address: "32 Bode Thomas Street, Surulere, Lagos",
    paymentMethod: "Paystack · card",
    paymentRef: "Ref: ps_6k1n4t8v3z",
    items: [
      { name: "Casamigos Blanco", subtitle: "Tequila · Qty 1", price: 58000, image: "/products/casamigos.png" },
      { name: "Jameson Irish Whiskey", subtitle: "Whiskey · Qty 1", price: 32000, image: "/products/jameson.png" },
    ],
  },
  {
    id: "LS-1037",
    customer: "Emeka Obi",
    total: 52000,
    status: "Cancelled",
    date: "12 Dec",
    subtotal: 52000,
    deliveryFee: 0,
    deliveryZone: "—",
    phone: "0807 789 0123",
    address: "9 Awolowo Road, Ikoyi, Lagos",
    paymentMethod: "Paystack · card",
    paymentRef: "Ref: ps_5c3r8p2w9m",
    items: [
      { name: "Hennessy Very Special", subtitle: "Cognac · Qty 1", price: 62000, image: "/products/hennessy.png" },
    ],
  },
  {
    id: "LS-1036",
    customer: "Zainab Musa",
    total: 174000,
    status: "Delivered",
    date: "11 Dec",
    subtotal: 165000,
    deliveryFee: 9000,
    deliveryZone: "Ikoyi",
    phone: "0808 890 1234",
    address: "3 Bourdillon Road, Ikoyi, Lagos",
    paymentMethod: "Paystack · card",
    paymentRef: "Ref: ps_7h2f5y1d8b",
    items: [
      { name: "Don Julio Reposado", subtitle: "Tequila · Qty 2", price: 140000, image: "/products/donjulio.png" },
      { name: "Chardonnay", subtitle: "White wine · Qty 1", price: 18500, image: "/products/chardonnay.png" },
    ],
  },
  {
    id: "LS-1035",
    customer: "Kelechi Okoro",
    total: 45500,
    status: "Delivered",
    date: "11 Dec",
    subtotal: 40000,
    deliveryFee: 5500,
    deliveryZone: "Gbagada",
    phone: "0809 901 2345",
    address: "11 Diya Street, Gbagada, Lagos",
    paymentMethod: "Paystack · card",
    paymentRef: "Ref: ps_4r9g3w6c1k",
    items: [
      { name: "Rafael Cordioli", subtitle: "Red wine · Qty 1", price: 32000, image: "/products/rafael.png" },
    ],
  },
];

const fmt = (n: number) => `₦${n.toLocaleString()}`;

const STATUS_STYLES: Record<OrderStatus, string> = {
  Paid: "bg-[#DCFCE7] text-[#166534]",
  Preparing: "bg-[#FEF3C7] text-[#92400E]",
  "Out for delivery": "bg-[#DBEAFE] text-[#1E40AF]",
  Delivered: "bg-gray-100 text-gray-700",
  Cancelled: "bg-[#FEE2E2] text-[#B91C1C]",
};

const PROGRESS_STEPS: OrderStatus[] = ["Paid", "Preparing", "Out for delivery", "Delivered"];

export default function AdminOrders() {
  const [orders] = useState<Order[]>(SAMPLE_ORDERS);
  const [selectedId, setSelectedId] = useState<string>("LS-1042");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("All");

  const selected = orders.find((o) => o.id === selectedId) ?? orders[0];

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || o.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-10 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-serif text-[2.4rem] leading-none text-black">Orders</h1>
          <p className="text-gray-500 text-[0.9rem] mt-2">Manage and fulfil customer orders</p>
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

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="New orders" value={3} sub="Waiting to be handled" />
        <StatCard label="To prepare" value={5} sub="Paid or preparing" />
        <StatCard label="Out for delivery" value={2} sub="On the way today" />
        <StatCard label="Delivered this week" value={14} sub="Completed orders" />
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 mb-5">
        {[
          { label: "All", count: 48 },
          { label: "Paid", count: 3 },
          { label: "Preparing", count: 5 },
          { label: "Out for delivery", count: 2 },
          { label: "Delivered", count: 36 },
          { label: "Cancelled", count: 2 },
        ].map(({ label, count }) => (
          <button
            key={label}
            onClick={() => setFilter(label)}
            className={`text-[0.85rem] font-medium px-4 py-2 rounded-full transition-colors ${
              filter === label ? "bg-black text-white" : "text-gray-500 hover:text-black"
            }`}
          >
            {label} {count}
          </button>
        ))}
      </div>

      {/* Main grid: table + detail panel */}
      <div className="grid grid-cols-[1fr_380px] gap-6 items-start">
        {/* Left: table */}
        <div>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="text-gray-500 text-[0.7rem] tracking-wider uppercase border-b border-gray-100">
                  <th className="text-left py-3 pl-6">Order</th>
                  <th className="text-left py-3">Customer</th>
                  <th className="text-left py-3">Total</th>
                  <th className="text-left py-3">Status</th>
                  <th className="text-left py-3">Date</th>
                  <th className="text-right py-3 pr-6"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => {
                  const isSelected = o.id === selectedId;
                  return (
                    <tr
                      key={o.id}
                      onClick={() => setSelectedId(o.id)}
                      className={`border-b border-gray-50 last:border-0 cursor-pointer transition-colors ${
                        isSelected ? "bg-[#F7F5F0]" : "hover:bg-gray-50"
                      }`}
                    >
                      <td className="pl-6 py-4 text-[0.85rem] font-semibold text-black">{o.id}</td>
                      <td className="py-4 text-[0.85rem] text-gray-700">{o.customer}</td>
                      <td className="py-4 text-[0.85rem] font-semibold text-black">{fmt(o.total)}</td>
                      <td className="py-4">
                        <StatusBadge status={o.status} />
                      </td>
                      <td className="py-4 text-[0.85rem] text-gray-500">
                        {o.date} {o.time && <span className="block text-[0.75rem]">{o.time}</span>}
                      </td>
                      <td className="py-4 pr-6 text-right">
                        <button className="h-7 w-7 rounded-full border border-gray-200 flex items-center justify-center">
                          {/* chevron-right icon */}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between mt-4">
            <p className="text-gray-500 text-[0.8rem]">Showing 1–8 of 48 orders</p>
            <div className="flex gap-2">
              <button className="h-8 w-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400">
                {/* chevron-left */}
              </button>
              <button className="h-8 w-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400">
                {/* chevron-right */}
              </button>
            </div>
          </div>
        </div>

        {/* Right: detail panel */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          {/* Order header */}
          <div className="flex items-start justify-between mb-1">
            <p className="text-gray-500 text-[0.7rem] tracking-wider uppercase">Order</p>
            <StatusBadge status={selected.status} />
          </div>
          <h2 className="font-serif text-[2rem] leading-none text-black">{selected.id}</h2>
          <p className="text-gray-500 text-[0.8rem] mt-1">Placed today at {selected.time ?? "10:24"}</p>

          {/* Items */}
          <p className="text-gray-500 text-[0.7rem] tracking-wider uppercase mt-6 mb-3">Items</p>
          <div className="grid gap-4">
            {selected.items.map((item) => (
              <div key={item.name} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-gray-100 overflow-hidden relative">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-[0.85rem] font-semibold text-black">{item.name}</p>
                    <p className="text-[0.75rem] text-gray-500">{item.subtitle}</p>
                  </div>
                </div>
                <p className="text-[0.85rem] font-semibold text-black">{fmt(item.price)}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 mt-5 pt-4 grid gap-2">
            <div className="flex justify-between text-[0.85rem] text-gray-500">
              <span>Subtotal</span>
              <span>{fmt(selected.subtotal)}</span>
            </div>
            <div className="flex justify-between text-[0.85rem] text-gray-500">
              <span>Delivery ({selected.deliveryZone})</span>
              <span>{fmt(selected.deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-[0.95rem] font-semibold text-black mt-1">
              <span>Total</span>
              <span>{fmt(selected.total)}</span>
            </div>
          </div>

          {/* Customer */}
          <p className="text-gray-500 text-[0.7rem] tracking-wider uppercase mt-6 mb-2">Customer</p>
          <p className="text-[0.85rem] font-semibold text-black">{selected.customer}</p>
          <p className="text-[0.8rem] text-gray-500">{selected.phone}</p>
          <p className="text-[0.8rem] text-gray-500">{selected.address}</p>

          {/* Payment */}
          <p className="text-gray-500 text-[0.7rem] tracking-wider uppercase mt-6 mb-2">Payment</p>
          <p className="text-[0.85rem] font-semibold text-black">{selected.paymentMethod}</p>
          <p className="text-[0.8rem] text-gray-500">{selected.paymentRef}</p>

          {/* Progress */}
          <p className="text-gray-500 text-[0.7rem] tracking-wider uppercase mt-6 mb-3">Progress</p>
          <div className="grid gap-3">
            {PROGRESS_STEPS.map((step, idx) => {
              const done = PROGRESS_STEPS.indexOf(selected.status) >= idx;
              return (
                <div key={step} className="flex items-center gap-3">
                  <span
                    className={`h-3 w-3 rounded-full border-2 ${
                      done ? "bg-black border-black" : "bg-white border-gray-300"
                    }`}
                  />
                  <span className={`text-[0.8rem] ${done ? "text-black font-semibold" : "text-gray-400"}`}>
                    {step}
                    {step === "Paid" && selected.time ? ` · ${selected.time}` : ""}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="grid gap-3 mt-6">
            <button className="bg-black text-white h-12 rounded-full text-[0.85rem] font-semibold">
              Mark as preparing
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button className="border border-gray-200 h-11 rounded-full text-[0.8rem] font-semibold text-black">
                Message customer
              </button>
              <button className="border border-[#FCA5A5] h-11 rounded-full text-[0.8rem] font-semibold text-[#B91C1C]">
                Cancel order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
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

function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-flex items-center gap-1 text-[0.7rem] font-semibold rounded-full px-2.5 py-1 ${STATUS_STYLES[status]}`}>
      ● {status}
    </span>
  );
}