import Image from "next/image"
import logo from "@/assets/logo.png"


export default function Navbar() {
  return (
    <div className="font-cormorant flex items-center justify-between max-w-7xl mx-auto">
      <div className="flex gap-6 items-center">
        <Image src={logo} alt="logo" className="h-24 w-32"/>
        <div className="font-cormorant flex gap-4 font-bold">
          <p className="cursor-pointer">LOCATE US</p>
          <p className="cursor-ppointer">WHOLESALE</p>
          <p className="cursor-pointer">ABOUT</p>
          <p className="cursor-pointer">CONTACT</p>
        </div>
      </div>
      <div className="flex gap-8 items-center font-bold">
        <div className="border flex w-fit h-10 border-black/50 rounded-lg grid-cols-[70%_30%]">
          <input type="text" placeholder="Search drinks" className="outline-0 placeholder:font-cormorant px-2 bg-white rounded-l-lg w-64"/>
          <div className=" text-white flex items-center justify-center px-4 bg-black rounded-r-lg">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.0} stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </div>
        </div>
        <div className="border border-black/70 py-2 px-4 rounded-lg">
          <p>Sign in / Register</p>
        </div>
        <div>
          <p>CART (0)</p>
        </div>
      </div>
    </div>
  )
};
