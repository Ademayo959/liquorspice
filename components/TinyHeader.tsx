export default function TinyHeader() {
  return (
    <div className="bg-black w-full font-cormorant">
      <div className="max-w-7xl mx-auto flex justify-between py-1.5 px-4">
        <p className="text-white">Shop 11, <span className="max-sm:hidden">E-mart Mall,</span> Orchid Road, Lekki, Lagos.</p>
        <div className="text-white flex gap-1 items-center">
          <p className="max-sm:hidden">Retail & Wholesale</p>
          <div className="h-0.5 w-0.5 rounded-full bg-white max-sm:hidden"></div>
          <p className="underline decoration-from-font underline-offset-2">Contact us</p>
        </div>
      </div>
    </div>
  )
};
