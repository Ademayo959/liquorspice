import TinyHeader from "@/components/TinyHeader"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export default function notFound() {
  return (
    <div>
      <TinyHeader />
      <Navbar />
      <div className="font-dmsans bg-[#faf8f3] min-h-[85vh] w-full flex flex-col items-center justify-center px-4 py-20 text-center overflow-hidden">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <p
              className="font-serif text-[16rem] max-sm:text-[9rem] leading-none select-none"
              style={{
                WebkitTextStroke: "1.2px #dfd9ce",
                color: "transparent",
              }}
            >
              404
            </p>
          </div>
          <p className="text-[0.85rem] uppercase tracking-[0.2em] font-semibold text-red-900 -mt-6 mb-3">
          // PAGE NOT FOUND
          </p>
          <h1 className="font-serif text-[4.2rem] max-sm:text-[2.6rem] leading-[1.05] text-black font-[500]">
            This shelf is <span className="italic">empty.</span>
          </h1>
          <p className="text-gray-500 font-dmsans text-[1.05rem] max-sm:text-[0.95rem] max-w-md mt-5 leading-relaxed">
            The page you&apos;re after has been moved, renamed, or poured out. Let&apos;s get you back to the good drinks.
          </p>
          <div className="flex items-center gap-3 mt-9 max-sm:flex-col max-sm:w-full">
            <div className="bg-black text-white rounded-full py-3.5 px-8 max-sm:w-full cursor-pointer hover:opacity-85 transition-opacity">
              <p className="font-bold text-[0.9rem] tracking-wide text-center">Back to the shop</p>
            </div>
            <div className="border border-black text-black rounded-full py-3.5 px-8 max-sm:w-full cursor-pointer hover:bg-black/5 transition-colors">
              <p className="font-bold text-[0.9rem] tracking-wide text-center">Contact us</p>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  )
};
