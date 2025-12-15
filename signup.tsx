import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sprout, Sun, Tractor, Building2 } from "lucide-react"
import Link from "next/link"

export default function SignUpPage() {
  const [userType, setUserType] = useState<"farmer" | "buyer">("farmer")

  return (
    <div className="flex flex-col min-h-screen bg-[#F5F8F5]">
      <header className="border-b bg-white">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center">
              <Sprout className="h-8 w-8 text-[#2B5C2B]" />
              <Sun className="h-6 w-6 text-[#2B5C2B] -ml-4 -mt-6" />
            </div>
            <span className="text-xl font-bold text-[#2B5C2B]">Kisan Connect</span>
          </Link>
        </div>
      </header>
      <main className="flex-1 container max-w-4xl mx-auto px-4 py-8 md:py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2B5C2B]/5 to-transparent rounded-3xl filter blur-3xl"></div>
        <div className="relative bg-white p-6 md:p-12 rounded-2xl shadow-lg">
          <h1 className="text-3xl font-bold text-center mb-8 text-[#2B5C2B]">Join Kisan Connect</h1>

          <div className="flex justify-center space-x-4 mb-8">
            <Button
              variant={userType === "farmer" ? "default" : "outline"}
              className={`flex items-center ${userType === "farmer" ? "bg-[#2B5C2B] text-white" : "text-[#2B5C2B] border-[#2B5C2B]"}`}
              onClick={() => setUserType("farmer")}
            >
              <Tractor className="mr-2 h-4 w-4" />
              Farmer
            </Button>
            <Button
              variant={userType === "buyer" ? "default" : "outline"}
              className={`flex items-center ${userType === "buyer" ? "bg-[#2B5C2B] text-white" : "text-[#2B5C2B] border-[#2B5C2B]"}`}
              onClick={() => setUserType("buyer")}
            >
              <Building2 className="mr-2 h-4 w-4" />
              Bulk Buyer
            </Button>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="John" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Doe" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="john@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required />
            </div>
            {userType === "farmer" && (
              <div className="space-y-2">
                <Label htmlFor="farmLocation">Farm Location</Label>
                <Input id="farmLocation" placeholder="City, State" required />
              </div>
            )}
            {userType === "buyer" && (
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input id="companyName" placeholder="Acme Corp" required />
              </div>
            )}
            <Button type="submit" className="w-full bg-[#2B5C2B] hover:bg-[#234A23]">
              Create Account
            </Button>
          </form>

          <p className="text-center mt-6 text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="text-[#2B5C2B] hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </main>
      <footer className="border-t bg-white">
        <div className="container flex flex-col gap-2 sm:flex-row py-6 w-full items-center px-4 md:px-6">
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} Kisan Connect. All rights reserved.</p>
          <nav className="sm:ml-auto flex gap-4 sm:gap-6">
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Terms of Service
            </Link>
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Privacy
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}

