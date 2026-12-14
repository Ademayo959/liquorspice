export default function TinyHeader() {
  return (
    <div className="bg-black w-full font-dmsans">
      <div className="max-w-7xl mx-auto flex justify-center items-center gap-2 text-[0.7rem] sm:text-[0.8rem] font-semibold py-2 px-4">
        <p className="text-white/90">Visit us at E-mart Mall, Lekki.</p>
        <div className="h-0.5 w-0.5 rounded-full bg-white/80"></div>
        <p className="text-white/90">Retail &amp; Wholesale</p>
        <div className="h-0.5 w-0.5 rounded-full bg-white/80"></div>
        <p className="text-white/90">18+ only</p>
      </div>
    </div>
  )
};