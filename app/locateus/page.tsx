import Navbar from "@/components/Navbar"
import CTA from "@/components/CTA"
import Footer from "@/components/Footer"

export default function page() {
  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto max-md:px-3">
        <div className="mt-20 max-sm:mt-15">
          <p className="text-[0.85rem] uppercase tracking-widest font-semibold font-dmsans text-red-900 mb-2">// LOCATE US</p>
          <h2 className="text-[4rem] line-clamp-2 md:text-[5.5rem] my-1 font-serif leading-[1.1] text-black font-[500]">
            Find us in <span className="italic">Lekki.</span>
          </h2>
          <p className="text-gray-600 font-dmsans font-medium text-[1.15rem] max-w-xl">Visit our shop at E-mart Mall, Orchid Road. Open the map for directions, or send us a message first.</p>
        </div>
        <div className="grid grid-cols-[63%_35%] gap-[2%] my-12 max-sm:grid-cols-1">
          <div className="rounded-3xl">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d991.1617478020908!2d3.541995768244036!3d6.439360441581503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf766c312c319%3A0x36bb279ec2e2cdea!2sLiquor%20Spice!5e0!3m2!1sen!2sng!4v1797276942575!5m2!1sen!2sng"
              width="600"
              height="450"
              style={{ border: 0 }}
              className="[filter:invert(10%)_hue-rotate(20deg)] w-full h-full rounded-3xl max-sm:h-[70vh]"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin">
            </iframe>
          </div>
          <div className="font-dmsans bg-[#F5F5F4] rounded-3xl p-8 max-sm:px-6">
            <p className="tracking-[0.18em] text-[0.8rem] font-bold">ADDRESS</p>
            <p className="my-3 text-[1.1rem] text-black/80 tracking-wide">Shop 11, E-mart Mall, Orchid Rd, before Royal Pine Estate gate, Lekki Penninsula II, Lekki 106104, Lagos</p>
            <div>
              <p className="tracking-[0.18em] text-[0.8rem] font-bold mb-4 mt-10">OPENING HOURS</p>
              <div className="border-t border-gray-200 flex justify-between items-center py-3 font-black/90 my-2">
                <p className="font-medium">Monday - Saturday</p>
                <p className="text-black/70">9:00 am - 9:30 pm</p>
              </div>
              <div className="border-t border-gray-200 flex justify-between items-center py-3 font-black/90 my-2">
                <p className="font-medium">Public Holiday</p>
                <p>[HOURS]</p>
              </div>
            </div>
            <div className="leading-3 mt-6 mb-12">
              <p className="tracking-[0.18em] text-[0.8rem] font-semibold mb-4">GET IN TOUCH</p>
              <p className="text-[1.05rem] font-semibold tracking-[0.1em]">08033267808</p>
            </div>
            <div className="grid gap-2">
              <div className="text-white bg-black rounded-full h-12 flex items-center justify-center cursor-pointer transition-all hover:bg-[#F5F5F4] hover:text-black hover:border hover:border-black ">
                <p className="font-semibold tracking-wide text-[0.9rem]">Get Directions</p>
              </div>
              <div className="text-black bg-[#F5F5F4] border border-black rounded-full h-12 flex items-center justify-center cursor-pointer transition-all hover:bg-black hover:text-[#F5F5F4] ">
                <p className="font-semibold tracking-wide text-[0.9rem]">Chat on Whatsapp</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mb-24">
          <p className="text-[0.85rem] uppercase tracking-widest font-semibold font-dmsans text-red-900 mb-2">// BEFORE YOU COME</p>
          <h2 className="text-[2.5rem] md:text-[4rem] font-serif leading-[1.1] text-black font-[500]">
            Getting <span className="italic">here</span>
          </h2>
          <div className="grid grid-cols-3 gap-6 my-9 max-sm:grid-cols-1">
            <div className="border border-black/10 p-6 rounded-3xl">
              <p className="text-[0.9rem] uppercase tracking-wider font-semibold font-dmsans text-red-900 mb-2">LANDMARK</p>
              <p className="font-serif text-[2rem]">Orchid Road, Lekki</p>
              <p className="text-black/60">Look for E-mart Mall, just before the Royal Pine Estate Gate</p>
            </div>
            <div className="border border-black/10 p-6 rounded-3xl">
              <p className="text-[0.9rem] uppercase tracking-wider font-semibold font-dmsans text-red-900 mb-2">PARKING</p>
              <p className="font-serif text-[2rem]">Parking</p>
              <p className="text-black/60">Look for E-mart Mall, just before the Royal Pine Estate Gate</p>
            </div>
            <div className="border border-black/10 p-6 rounded-3xl">
              <p className="text-[0.9rem] uppercase tracking-wider font-semibold font-dmsans text-red-900 mb-2">PICK-UP & DELIVERY </p>
              <p className="font-serif text-[2rem]">Order Ahead</p>
              <p className="text-black/60">Look for E-mart Mall, just before the Royal Pine Estate Gate</p>
            </div>
          </div>
        </div>
      </div>
      <CTA />
      <Footer />
    </div>
  )
};
