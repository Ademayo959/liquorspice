import Image from "next/image"
import whyus1 from "@/assets/whyus/whyus1.jpeg"
import whyus2 from "@/assets/whyus/whyus2.jpeg"
import whyus3 from "@/assets/whyus/whyus3.jpeg"

export default function WhyUs() {
  return (
    <section className="font-cormorant max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 py-14 gap-12 items-center">
        <div>
          <p className="text-sm tracking-widest uppercase">WHY US</p>
          <h2 className="text-[3rem] font-bold leading-tight">Good wine is better shared.</h2>
          <div className="border-t border-gray-100 py-4 mt-4">
            <p className="font-bold text-[1.5rem]">A premium, curated selection</p>
            <p className="text-[1.15rem]">Wines, champagnes and spirits chosen for every occasion.</p>
          </div>
          <div className="border-t border-gray-100 py-4">
            <p className="font-bold text-[1.5rem]">Retail and Wholesale</p>
            <p className="text-[1.15rem]">One bottle for dinner or a bulk order for your event.</p>
          </div>
          <div className="border-t border-gray-100 py-4">
            <p className="font-bold text-[1.5rem]">Easy, secure checkout</p>
            <p className="text-[1.15rem]">Pay online with card or bank transfer, or visit us in Lekki.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 h-[520px] lg:h-[600px]">
          <div className="h-full min-h-0 overflow-hidden rounded-3xl">
            <Image src={whyus2} alt="People sharing a drink" className="w-full h-full object-cover"/>
          </div>
          <div className="grid grid-rows-2 gap-4 h-full min-h-0">
            <div className="h-full min-h-0 overflow-hidden rounded-3xl">
              <Image src={whyus1} alt="Curated wine selection" className="w-full h-full object-cover" />
            </div>
            <div className="h-full min-h-0 overflow-hidden rounded-3xl">
              <Image src={whyus3} alt="Wine glasses and celebration" className="w-full h-full object-cover"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}