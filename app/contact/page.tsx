import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"

export default function page() {
  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto max-md:px-3">
        <div className="grid grid-cols-[47%_47%] gap-[6%] items-start my-18">
          <div>
            <div className="mt-10 max-sm:mt-15">
              <p className="text-[0.85rem] uppercase tracking-widest font-semibold font-dmsans text-red-900 mb-2">// CONTACT</p>
              <h2 className="text-[4rem] line-clamp-2 md:text-[5.5rem] my-1 font-serif leading-[1.1] text-black font-[500]">
                Say <span className="italic">hello!</span>
              </h2>
              <p className="text-gray-600 font-dmsans font-medium text-[1.15rem] max-w-xl">Question about an order, wholesale or an event? <br /> Send us a message and we'll get back to you.</p>
            </div>
            <div className="font-dmsans mt-10">
              <div className="border-t border-gray-200 grid grid-cols-[25%_75%] items-center py-3 font-black/90 my-2">
                <p className="text-black/70">Phone</p>
                <p className="font-medium">0803 326 7808</p>
              </div>
              <div className="border-t border-gray-200 grid grid-cols-[25%_75%] items-center py-3 font-black/90 my-2">
                <p className="text-black/70">Whatsapp</p>
                <p className="font-medium">Chat with us</p>
              </div>
              <div className="border-t border-gray-200 grid grid-cols-[25%_75%] items-center py-3 font-black/90 my-2">
                <p className="text-black/70">Instagram</p>
                <p className="font-medium">@ddliquorspice</p>
              </div>
              <div className="border-y border-gray-200 grid grid-cols-[25%_75%] items-center py-3 font-black/90 my-2">
                <p className="text-black/70">Visit</p>
                <p className="font-medium">Shop 11, E-mart Mall, Orchid Rd, before Royal Pine Estate gate, Lekki Penninsula II, Lekki 106104, Lagos</p>
              </div>
            </div>
          </div>
          <div className="border border-gray-200 shadow-lg px-6 py-10 rounded-3xl h-full">
            <p className="font-serif text-[2.3rem] mb-4">Send us a message</p>
            <div className="grid grid-cols-2 gap-6 my-2">
              <div>
                <p className="text-[0.9rem] font-medium mb-1">Full Name</p>
                <input type="text" className="border border-gray-200 px-3 py-2 rounded-xl w-full" placeholder="Your Name" />
              </div>
              <div>
                <p className="text-[0.9rem] font-medium mb-1">Email Address</p>
                <input type="text" className="border border-gray-200 px-3 py-2 rounded-xl w-full" placeholder="you@example.com" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 my-2">
              <div>
                <p className="text-[0.9rem] font-medium mb-1">Phone Number <span className="text-black/60">(optional)</span></p>
                <input type="text" className="border border-gray-200 px-3 py-2 rounded-xl w-full" placeholder="0801 234 5678" />
              </div>
              <div>
                <p className="text-[0.9rem] font-medium mb-1">Topic</p>
                <select className="border border-gray-200 px-3 py-2 rounded-xl w-full">
                  <option selected value="General Question">General Question</option>
                  <option value="Partnership">Partnership</option>
                </select>
              </div>
            </div>
            <div className="my-2">
              <p className="text-[0.9rem] font-medium mb-1">Message</p>
              <textarea name="" placeholder="How can we help?" className="resize-none h-40 border border-gray-200 px-3 py-2 rounded-xl w-full"></textarea>
            </div>
            <div className="text-white bg-black rounded-full mt-2 h-12 w-full flex items-center justify-center cursor-pointer transition-all hover:bg-[#F5F5F4] hover:text-black hover:border hover:border-black ">
              <p className="font-semibold tracking-wide text-[0.9rem]">Send message</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
};
