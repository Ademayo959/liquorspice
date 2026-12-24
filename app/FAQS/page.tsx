"use client"

import { useState } from "react"
import TinyHeader from "@/components/TinyHeader"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const faqData = [
  {
    category: "ORDERING & PAYMENT",
    items: [
      {
        q: "How can I pay?",
        a: "You can pay securely online with a card, bank transfer or USSD through Paystack.",
      },
      {
        q: "Do I need to create an account?",
        a: "No, you can check out as a guest, but creating an account makes it faster to reorder and track your deliveries.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "If your order has not been dispatched yet, send us a message on WhatsApp with your order number and we will update or cancel it for you.",
      },
    ],
  },
  {
    category: "DELIVERY & PICK-UP",
    items: [
      {
        q: "Do you deliver?",
        a: "Yes, we deliver across Lagos and nationwide via trusted courier partners. Delivery timelines and fees depend on your location.",
      },
      {
        q: "Can I collect my order in store?",
        a: "Yes. Choose store pickup at checkout and collect your bottles at Shop 11, E-mart Mall, Orchid Road, Lekki.",
      },
    ],
  },
  {
    category: "AGE & RESPONSIBILITY",
    items: [
      {
        q: "Do I need to be 18 to buy?",
        a: "Yes. You must be at least 18 years old to purchase alcohol. We may ask for valid ID on delivery or pickup.",
      },
    ],
  },
  {
    category: "ABOUT THE SHOP",
    items: [
      {
        q: "What do you sell?",
        a: "Premium wines, champagnes, cognacs, whisky, tequila, vodka, rum, brandy and mixers—retail and wholesale.",
      },
      {
        q: "Do you sell wholesale?",
        a: "Yes, we supply bulk orders for events, bars, restaurants and corporate gifting. Reach out via WhatsApp or the wholesale page for pricing.",
      },
      {
        q: "Where is the shop and when is it open?",
        a: "Shop 11, E-mart Mall, Orchid Road, before Royal Pine Estate gate, Lekki, Lagos. Open Monday to Saturday, 9am – 8pm.",
      },
      {
        q: "What if there is a problem with my order?",
        a: "Contact us on WhatsApp or through the contact page within 24 hours of delivery and we will resolve any missing, damaged or incorrect item.",
      },
    ],
  },
]

export default function page() {
  const [openKey, setOpenKey] = useState<string | null>("How can I pay?")
  return (
    <div>
      <TinyHeader />
      <Navbar />
      <div className="font-serif max-w-7xl mx-auto px-4 py-16 max-sm:py-10">
        <div className="grid grid-cols-[32%_68%] max-sm:grid-cols-1 gap-12 max-sm:gap-10">

          {/* Left column — heading + buttons */}
          <div className="h-fit">
            <p className="text-[0.85rem] uppercase tracking-widest font-semibold font-dmsans text-red-900 mb-4">
            // FAQ
            </p>

            <h1 className="text-[5rem] max-sm:text-[2.8rem] leading-[1.02] text-black font-[500]">
              Frequently<br />
              asked<br />
              <span className="italic">questions</span>
            </h1>

            <p className="text-gray-600 font-dmsans font-medium text-[1rem] max-w-xs mt-5 leading-relaxed">
              Can&apos;t find your answer? Send us a message and we&apos;ll help.
            </p>

            <div className="flex gap-3 mt-7">
              <div className="bg-black text-white rounded-full py-3 px-7 cursor-pointer hover:opacity-85 transition-opacity">
                <p className="font-bold font-dmsans text-[0.85rem]">Contact us</p>
              </div>
              <div className="border border-gray-300 text-black rounded-full py-3 px-7 cursor-pointer hover:bg-gray-50 transition-colors">
                <p className="font-bold font-dmsans text-[0.85rem]">WhatsApp</p>
              </div>
            </div>
          </div>

          {/* Right column — accordion groups */}
          <div className="grid gap-10">
            {faqData.map((group, groupIndex) => (
              <div key={groupIndex}>
                <p className="text-[0.95rem] uppercase tracking-[0.2em] font-semibold font-dmsans text-red-900 pb-3 border-b border-gray-200">
                  {group.category}
                </p>

                <div>
                  {group.items.map((item) => {
                    const isOpen = openKey === item.q

                    return (
                      <div key={item.q} className="border-b border-gray-200">
                        <div
                          onClick={() => setOpenKey(isOpen ? null : item.q)}
                          className="flex items-center justify-between py-5 cursor-pointer"
                        >
                          <p className="font-serif text-[1.75rem] max-sm:text-[1.15rem] text-black">
                            {item.q}
                          </p>

                          <div
                            className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ml-4 transition-colors ${isOpen ? "bg-black text-white" : "border border-gray-200 text-black"
                              }`}
                          >
                            <p className="text-[1.1rem] leading-none font-dmsans">
                              {isOpen ? "−" : "+"}
                            </p>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="pb-5">
                            <p className="text-gray-600 font-dmsans text-[0.95rem] leading-relaxed max-w-2xl">
                              {item.a}
                            </p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </div>
  )
};
