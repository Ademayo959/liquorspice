import Image from "next/image"
import logo from "@/assets/logo.png"
import Link from "next/link"

export default function Navbar() {
  return (
    <div className="font-dmsans py-4 px-4">
      <div className="max-w-7xl mx-auto bg-white border border-gray-200 shadow-sm rounded-2xl px-4 lg:px-6 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex gap-8 items-center">
            <Image src={logo} alt="logo" className="h-12 w-16 lg:h-14 lg:w-20 object-contain" />
          </Link>
          <div className="hidden lg:flex gap-5 text-[0.95rem] font-medium">
              <Link href="/shop" className="cursor-pointer hover:underline underline-offset-4">Shop</Link>
              <p className="cursor-pointer hover:underline underline-offset-4">Wine</p>
              <p className="cursor-pointer hover:underline underline-offset-4">Spirits</p>
              <p className="cursor-pointer hover:underline underline-offset-4">Champagne</p>
              <Link href="/FAQS" className="cursor-pointer hover:underline underline-offset-4">Wholesale</Link>
              <Link href="/about" className="cursor-pointer hover:underline underline-offset-4">About</Link>
              <Link href="/contact" className="cursor-pointer hover:underline underline-offset-4">Contact</Link>
              <Link href="/locateus" className="cursor-pointer hover:underline underline-offset-4">Locate us</Link>
            </div>
          <div className="flex gap-2 lg:gap-4 items-center">
            <div className="cursor-pointer p-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.0} stroke="currentColor" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </div>
            <Link href="signup" className="cursor-pointer p-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.0} stroke="currentColor" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </Link>
            <div className="relative cursor-pointer p-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.0} stroke="currentColor" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-red-700 text-white text-[0.6rem] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                0
              </span>
            </div>
            <Link href="/shop" className="hidden lg:block bg-black text-white py-2.5 px-6 rounded-full cursor-pointer hover:opacity-80 transition-opacity">
              <p className="font-bold text-[0.9rem] tracking-wide">Shop now</p>
            </Link>
            <div className="lg:hidden cursor-pointer p-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.0} stroke="currentColor" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}