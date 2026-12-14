import logo from "@/assets/logo.png"
import Image from "next/image"

export default function Footer() {
  return (
    <div className="font-cormorant border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto ">
        <div className="grid grid-cols-[35%_20%_20%_25%]">
          <div>
            <Image src={logo} className="h-22 w-27" alt="logo" />
            <div>
              <p className="w-[70%] text-gray-700">Shop 11, E-mart Mall, Orchid Road, before Royal Pine Estate gate, Lekki, Lagos.</p>
              <div className="bg-black text-white py-3 my-3 px-8 w-fit rounded-lg">
                <p className="font-bold text-[1.1rem]">Chat on Whatsapp</p>
              </div>
              <span className="flex gap-1 font-bold items-center">
                <p>Intagram</p>
                <div className="underline flex items-center gap-1 transition-all hover:gap-2 tracking-wide">
                  <a href="https://www.instagram.com/ddliquorspice/" className="">@ddliquorspice</a>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.0} stroke="currentColor" className="h-4 w-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </span>
            </div>
          </div>
          <div>
            <p className="font-bold text-[1.2rem]">SHOP</p>
            <div className="grid gap-2 font-bold text-[1.1rem] mt-4">
              <p>Wine</p>
              <p>Champagne</p>
              <p>Cognac</p>
              <p>Whisky</p>
              <p>Vodka & Rum</p>
              <p>Wholesale</p>
            </div>
          </div>
          <div>
            <p className="font-bold text-[1.2rem]">VISIT US</p>
            <div className="mt-4 font-bold grid gap-2">
              <p>Locate us</p>
              <p>GET THE APP</p>
              <div className="bg-black text-white py-3 cursor-pointer px-6 w-fit rounded-xl">
                <p className="font-bold">Install app</p>
              </div>
            </div>
          </div>
          <div>
            <p className="font-bold text-[1.2rem]">JOIN THE WAITLIST</p>
            <p className="text-gray-700 my-3">Be the first to hear about new arrivals and offers</p>
            <div className="grid gap-3">
              <div>
                <input type="text" className="border border-gray-200 rounded-xl h-12 w-full px-3" placeholder="Your email address" />
              </div>
              <div className="bg-black text-white h-12 flex items-center justify-center w-full rounded-xl">
                <p className="font-bold text-[1.2rem]">Join the waitlist</p>
              </div>
            </div>
          </div>
        </div>
        <hr className="text-gray-100 mt-12 mb-4" />
        <div className="text-gray-600 flex justify-between items-center">
          <p>© 2026 Liquor Spice. All rights reserved.</p>
          <p>Must be 18 or older to purchase. Please drink responsibly</p>
        </div>
      </div>

    </div>
  )
};
