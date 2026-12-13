import logo from "@/assets/logo.png"
import Image from "next/image"

export default function Footer() {
  return (
    <div>
      <div className="max-w-7xl mx-auto grid grid-col-[25%_20%_20%_35%]">
        <div>
          <Image src={logo} className="h-22 w-27" alt="logo" />
          <div>
            <p>Shop 11, E-mart Mall, Orchid</p>
          </div>
        </div>

      </div>
    </div>
  )
};
