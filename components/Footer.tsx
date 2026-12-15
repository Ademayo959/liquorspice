import logo from "@/assets/logo.png"
import Image from "next/image"

export default function Footer() {
  return (
    <div className="font-dmsans border-t border-gray-100 py-12 px-4 md:px-0">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[35%_20%_20%_25%] gap-10 lg:gap-0">
          <div>
            <Image src={logo} className="h-24 w-29" alt="logo" />
            <div>
              <p className="w-[70%] text-gray-600 text-[0.85rem] font-medium">Shop 11, E-mart Mall, Orchid Road, before Royal Pine Estate gate, Lekki, Lagos.</p>
              <div className="bg-black cursor-pointer text-white py-3 my-5 px-8 w-fit rounded-full">
                <p className="font-bold text-[0.9rem]">Chat on Whatsapp</p>
              </div>
              <span className="flex gap-1 font-semibold items-center text-[0.9rem]">
                <p>Intagram</p>
                <div className="flex items-center gap-1 transition-all hover:gap-2 tracking-wide">
                  <a href="https://www.instagram.com/ddliquorspice/" className="">@ddliquorspice</a>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.0} stroke="currentColor" className="h-4 w-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </span>
            </div>
          </div>
          <div>
            <p className="font-semibold text-[0.9rem] tracking-[0.2rem]">SHOP</p>
            <div className="grid gap-2 font-medium text-[0.8rem] text-black/80 mt-4">
              <p className="cursor-pointer">Wine</p>
              <p className="cursor-pointer">Champagne</p>
              <p className="cursor-pointer">Cognac</p>
              <p className="cursor-pointer">Whisky</p>
              <p className="cursor-pointer">Vodka & Rum</p>
              <p className="cursor-pointer">Wholesale</p>
            </div>
          </div>
          <div>
            <p className="font-semibold text-[0.9rem] tracking-[0.2rem]">VISIT US</p>
            <div className="mt-4 font-meduim grid gap-2">
              <p className="text-[0.8rem] cursor-pointer">Locate us</p>
              <p className="mt-4 font-semibold text-[0.8rem] tracking-[0.1rem]">GET THE APP</p>
              <div className="bg-black cursor-pointer text-white h-12 flex items-center cursor-pointer px-6 w-fit rounded-full">
                <p className="font-semibold text-[0.9rem]">Install app</p>
              </div>
            </div>
          </div>
          <div>
            <p className="font-bold text-[0.9rem] tracking-[0.2rem]">JOIN THE WAITLIST</p>
            <p className="text-gray-600 text-[0.85rem] font-medium my-3">Be the first to hear about new arrivals and offers</p>
            <div className="grid gap-3">
              <div>
                <input type="text" className="border border-gray-200 rounded-full h-12 w-full px-3" placeholder="Your email address" />
              </div>
              <div className="bg-black cursor-pointer text-white h-12 flex items-center justify-center w-full rounded-full">
                <p className="font-bold text-[0.9rem]">Join the waitlist</p>
              </div>
            </div>
          </div>
        </div>
        <hr className="text-gray-100 mt-12 mb-4" />
        <div className="text-gray-600 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0 text-[0.9rem] text-center sm:text-left">
          <p>© 2026 Liquor Spice. All rights reserved.</p>
          <p>Must be 18 or older to purchase. Please drink responsibly</p>
        </div>
      </div>

    </div>
  )
};