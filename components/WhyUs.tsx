import Image from "next/image"
import whyus1 from "@/assets/whyus/whyus1.jpeg"
import whyus2 from "@/assets/whyus/whyus2.jpeg"
import whyus3 from "@/assets/whyus/whyus3.jpeg"

export default function WhyUs() {
  return (
    <section className="font-serif px-4 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-[1rem] uppercase tracking-widest font-medium font-dmsans text-red-900 mb-2">// WHY US</p>
          <h2 className="text-[2.5rem] md:text-[4rem] leading-[1.1] text-black font-[500]">
            Good drinks are better <span className="italic">shared.</span>
          </h2>
          <div className="mt-8 font-dmsans">
            <div className="border-t border-gray-200 py-5">
              <p className="font-medium text-[1.2rem]">A curated selection</p>
              <p className="text-gray-600 text-[0.95rem] mt-1">Wines, champagnes and spirits chosen for every occasion.</p>
            </div>
            <div className="border-t border-gray-200 py-5">
              <p className="font-medium text-[1.2rem]">Retail and wholesale</p>
              <p className="text-gray-600 text-[0.95rem] mt-1">One bottle for dinner, or a full order for your event.</p>
            </div>
            <div className="border-t border-gray-200 py-5">
              <p className="font-medium text-[1.2rem]">Easy, secure checkout</p>
              <p className="text-gray-600 text-[0.95rem] mt-1">Pay online with card or bank transfer, or visit us in Lekki.</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 h-[420px] md:h-[520px] min-h-0">
          <div className="relative h-full min-h-0 overflow-hidden rounded-2xl">
            <Image src={whyus2} alt="People sharing a drink" fill className="object-cover" />
          </div>
          <div className="grid grid-rows-2 gap-4 h-full min-h-0">
            <div className="relative min-h-0 overflow-hidden rounded-2xl">
              <Image src={whyus1} alt="Curated wine selection" fill className="object-cover" />
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-2xl">
              <Image src={whyus3} alt="Wine glasses and celebration" fill className="object-cover" />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}