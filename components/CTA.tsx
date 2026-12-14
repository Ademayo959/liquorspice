export default function CTA() {
  return (
    <div className="font-serif px-4 my-16">
      <div className="max-w-7xl mx-auto bg-gradient-to-b from-[#3a0d18] via-[#1a0508] to-black rounded-3xl py-20 px-6 md:px-16 flex flex-col items-center text-center">

        <p className="text-[0.9rem] tracking-[0.18em] font-medium font-dmsans uppercase text-pink-200 mb-4">
          Liquor Spice · Lekki
        </p>

        <h2 className="text-white text-[2.6rem] md:text-[5rem] leading-[1.05] max-w-2xl">
          Come in, or order from <span className="italic">home.</span>
        </h2>

        <p className="text-gray-400 font-dmsans text-[0.95rem] mt-5">
          Shop 11, E-mart Mall, Orchid Road, Lekki.
        </p>

        <div className="flex gap-3 mt-8 font-dmsans max-sm:grid">
          <div className="bg-white text-black rounded-full py-3 px-7 cursor-pointer hover:opacity-80 transition-opacity">
            <p className="font-bold text-[0.85rem] tracking-wide">Shop now</p>
          </div>
          <div className="border border-white/40 text-white rounded-full py-3 px-7 cursor-pointer hover:bg-white/10 transition-colors">
            <p className="font-bold text-[0.85rem] tracking-wide">Get directions</p>
          </div>
        </div>

      </div>
    </div>
  )
}