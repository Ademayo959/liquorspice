"use client"
import { useState } from "react"
import Image from "next/image"
import bg from "@/assets/signin.jpeg"
import logo from "@/assets/logo.png"
import Link from "next/link"
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function page() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  //loading state
  const [isLoading, setIsLoading] = useState<boolean>(false)

  async function handleSignin() {
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.error ?? "Sign in failed");
        return;
      }

      toast.success("Signed in");

      if (result.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/shop");
      }
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-2 h-screen w-full overflow-y-hidden">
      <div className="relative h-full w-full overflow-hidden">
        <Image src={bg} alt="Background Image for signup" fill className="object-cover h-screen" />
        {/**<div className="absolute top-20 left-10 z-10">
          <p className="font-dmsans font-medium tracking-[0.1em]">LIQUOR SPICE</p>
          <p className="font-serif text-[4.5rem] leading-18 tracking-[0.02em] my-6 max-w-[70%]">A better experience starts here.</p>
          <p className="font-dmsans">Discover a world of wines and spirits</p>
        </div> */}
      </div>
      <div className="font-dmsans bg-white h-full w-full px-16 py-10 max-lg:px-6 max-lg:py-8 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <Image src={logo} alt="logo" className="h-16 w-16 object-contain" />
          <p className="cursor-pointer font-medium text-[0.9rem] text-black whitespace-nowrap">
            ← Back to shop
          </p>
        </div>
        <div className="max-w-[460px] w-full mx-auto my-10 max-lg:my-8">
          <p className="font-serif text-[2.8rem] leading-[1.1] text-black">Sign in</p>
          <p className="text-gray-600 text-[1rem] mt-2">Welcome back. Enter your details to continue.</p>
          <div className="grid gap-5 mt-8">
            <div>
              <p className="font-semibold text-[0.9rem] text-black mb-2">Email address</p>
              <input
                value={email}
                onChange={(e) => { setEmail(e.target.value) }}
                type="email"
                placeholder="you@example.com"
                className="border border-gray-200 rounded-lg h-12 w-full px-4 text-[0.95rem] outline-0 placeholder:text-gray-400" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-[0.9rem] text-black">Password</p>
                <p className="text-[0.85rem] text-gray-600 underline cursor-pointer">Forgot password?</p>
              </div>
              <input
                value={password}
                onChange={(e) => { setPassword(e.target.value) }}
                type="password"
                placeholder="Your password"
                className="border border-gray-200 rounded-lg h-12 w-full px-4 text-[0.95rem] outline-0 placeholder:text-gray-400" />
            </div>
            <button disabled={isLoading} onClick={handleSignin} className="bg-black text-white h-12 rounded-lg flex items-center justify-center cursor-pointer hover:opacity-85 transition-opacity mt-2">
              <p className="font-bold text-[0.95rem]">{isLoading ? "Loading..." : "Sign In"}</p>
            </button>
            <div className="flex items-center gap-4 my-1">
              <div className="h-[1px] bg-gray-200 flex-1"></div>
              <p className="text-gray-400 text-[0.85rem]">or</p>
              <div className="h-[1px] bg-gray-200 flex-1"></div>
            </div>
            <div className="border border-gray-200 h-12 rounded-lg flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.08.73-2.47 1.16-4.23 1.16-3.26 0-6.02-2.2-7.01-5.16H1.01v3.14C3.03 21.2 7.21 24 12 24z" />
                <path fill="#FBBC05" d="M4.99 13.99c-.25-.73-.39-1.51-.39-2.31s.14-1.58.39-2.31V6.23H1.01C.37 7.55 0 9.03 0 10.68s.37 3.13 1.01 4.45l3.98-3.14z" />
                <path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.03 2.8 1.01 6.77l3.98 3.14c.99-2.96 3.75-5.16 7.01-5.16z" />
              </svg>
              <p className="font-semibold text-[0.9rem] text-black">Continue with Google</p>
            </div>
            <p className="text-center text-gray-600 text-[0.9rem] mt-2">
              New to Liquor Spice? <Link href="/signup" className="text-black font-semibold underline cursor-pointer">Create an account</Link>
            </p>
          </div>
        </div>
        <p className="text-center text-gray-500 text-[0.8rem]">
          Must be 18 or older to purchase · Please drink responsibly
        </p>
      </div>

    </div>
  )
};
