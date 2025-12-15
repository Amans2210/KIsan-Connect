import { ArrowRight, Shield, TrendingUp, Truck, Users, Sun, Sprout } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center">
              <Sprout className="h-8 w-8 text-[#2B5C2B]" />
              <Sun className="h-6 w-6 text-[#2B5C2B] -ml-4 -mt-6" />
            </div>
            <span className="text-xl font-bold text-[#2B5C2B]">Kisan Connect</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="#features">
              Features
            </Link>
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="#how-it-works">
              How It Works
            </Link>
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="#contact">
              Contact
            </Link>
          </nav>
          <div className="flex gap-4">
            <Link
              className="inline-flex h-9 items-center justify-center rounded-md bg-[#2B5C2B] px-4 text-sm font-medium text-white shadow transition-colors hover:bg-[#234A23] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2B5C2B]"
              href="/signup"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-[#F5F8F5]">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-[#2B5C2B]">
                    Connecting Farmers Directly to Bulk Buyers
                  </h1>
                  <p className="max-w-[600px] text-gray-600 md:text-xl">
                    Empower your farming business with technology-driven solutions. Get fair prices, secure
                    transactions, and simplified logistics.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link
                    className="inline-flex h-10 items-center justify-center rounded-md border border-[#2B5C2B] px-8 text-sm font-medium text-[#2B5C2B] shadow-sm transition-colors hover:bg-[#2B5C2B] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2B5C2B]"
                    href="/signup/farmer"
                  >
                    Join as Farmer
                  </Link>
                  <Link
                    className="inline-flex h-10 items-center justify-center rounded-md border border-[#2B5C2B] px-8 text-sm font-medium text-[#2B5C2B] shadow-sm transition-colors hover:bg-[#2B5C2B] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2B5C2B]"
                    href="/signup/buyer"
                  >
                    Register as Buyer
                  </Link>
                  <Link
                    className="inline-flex h-10 items-center justify-center rounded-md border border-[#2B5C2B] px-8 text-sm font-medium text-[#2B5C2B] shadow-sm transition-colors hover:bg-[#2B5C2B] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2B5C2B]"
                    href="/signup/inspector"
                  >
                    Join as Inspector
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#2B5C2B]/10 to-transparent rounded-xl" />
                <div className="grid grid-cols-1 gap-6 relative">
                  {[
                    { icon: Shield, title: "Pre-Harvest Inspection", desc: "Expert quality assessment" },
                    { icon: TrendingUp, title: "Price Guarantee", desc: "Market-based minimum prices" },
                    { icon: Users, title: "Direct Connections", desc: "No intermediaries" },
                    { icon: Truck, title: "Simplified Logistics", desc: "Buyer-managed transport" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg transform hover:scale-105 transition-transform"
                    >
                      <div className="bg-[#2B5C2B]/10 p-3 rounded-full">
                        <item.icon className="h-6 w-6 text-[#2B5C2B]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#2B5C2B]">{item.title}</h3>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-[#2B5C2B]">Access Your Dashboard</h2>
                <p className="max-w-[900px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Choose your role to access your personalized dashboard
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-8">
                <Link
                  href="/login"
                  className="group flex flex-col items-center justify-center p-6 bg-white rounded-lg border border-[#2B5C2B]/20 hover:border-[#2B5C2B] transition-all hover:shadow-lg"
                >
                  <div className="bg-[#2B5C2B]/10 p-3 rounded-full mb-4">
                    <Users className="h-6 w-6 text-[#2B5C2B]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#2B5C2B] mb-2">Buyer Dashboard</h3>
                  <p className="text-sm text-gray-600 text-center mb-4">Access auctions, manage bids, and track payments</p>
                  <Button className="bg-[#2B5C2B] hover:bg-[#234A23] text-white">
                    Login to Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <Link
                  href="/login"
                  className="group flex flex-col items-center justify-center p-6 bg-white rounded-lg border border-[#2B5C2B]/20 hover:border-[#2B5C2B] transition-all hover:shadow-lg"
                >
                  <div className="bg-[#2B5C2B]/10 p-3 rounded-full mb-4">
                    <Sprout className="h-6 w-6 text-[#2B5C2B]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#2B5C2B] mb-2">Farmer Dashboard</h3>
                  <p className="text-sm text-gray-600 text-center mb-4">List crops, track sales, and manage inventory</p>
                  <Button className="bg-[#2B5C2B] hover:bg-[#234A23] text-white">
                    Login to Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <Link
                  href="/login"
                  className="group flex flex-col items-center justify-center p-6 bg-white rounded-lg border border-[#2B5C2B]/20 hover:border-[#2B5C2B] transition-all hover:shadow-lg"
                >
                  <div className="bg-[#2B5C2B]/10 p-3 rounded-full mb-4">
                    <Shield className="h-6 w-6 text-[#2B5C2B]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#2B5C2B] mb-2">Inspector Dashboard</h3>
                  <p className="text-sm text-gray-600 text-center mb-4">Manage inspections and quality assessments</p>
                  <Button className="bg-[#2B5C2B] hover:bg-[#234A23] text-white">
                    Login to Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-[#2B5C2B]">How It Works</h2>
                <p className="max-w-[900px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  A streamlined process designed for efficiency and transparency
                </p>
              </div>
            </div>
            <div className="mt-12 relative">
              <div className="grid gap-8 lg:grid-cols-5">
                {[
                  { step: 1, title: "Crop Listing", desc: "List your harvest with detailed specifications" },
                  { step: 2, title: "Quality Check", desc: "Expert inspection and verification" },
                  { step: 3, title: "Price Setting", desc: "Set minimum price based on market rates" },
                  { step: 4, title: "Buyer Matching", desc: "Connect with verified bulk buyers" },
                  { step: 5, title: "Secure Transaction", desc: "Complete sale with guaranteed payment" },
                ].map((item, index) => (
                  <div key={index} className="relative flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-[#2B5C2B] text-white flex items-center justify-center font-bold text-lg mb-4 relative z-10">
                      {item.step}
                    </div>
                    <h3 className="font-semibold text-[#2B5C2B] mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-[#F5F8F5]">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-[#2B5C2B]">For Farmers</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#2B5C2B]" />
                      Direct access to bulk buyers
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#2B5C2B]" />
                      Guaranteed minimum prices
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#2B5C2B]" />
                      Simplified post-harvest logistics
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#2B5C2B]" />
                      Secure payment system
                    </li>
                  </ul>
                </div>
                <Link
                  className="inline-flex h-10 items-center justify-center rounded-md bg-[#2B5C2B] px-8 text-sm font-medium text-white shadow transition-colors hover:bg-[#234A23] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2B5C2B] w-fit"
                  href="/signup/farmer"
                >
                  Start Selling
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-[#2B5C2B]">For Buyers</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#2B5C2B]" />
                      Access to verified farmers
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#2B5C2B]" />
                      Quality-assured produce
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#2B5C2B]" />
                      Transparent pricing
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#2B5C2B]" />
                      Streamlined procurement
                    </li>
                  </ul>
                </div>
                <Link
                  className="inline-flex h-10 items-center justify-center rounded-md border border-[#2B5C2B] px-8 text-sm font-medium text-[#2B5C2B] shadow-sm transition-colors hover:bg-[#F0F4F0] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2B5C2B] w-fit"
                  href="/signup/buyer"
                >
                  Start Buying
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-[#2B5C2B]">
                  Ready to Transform Your Agricultural Business?
                </h2>
                <p className="max-w-[900px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Join thousands of farmers and buyers already benefiting from our platform
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link
                  className="inline-flex h-10 items-center justify-center rounded-md bg-[#2B5C2B] px-8 text-sm font-medium text-white shadow transition-colors hover:bg-[#234A23] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2B5C2B]"
                  href="/signup/farmer"
                >
                  Get Started Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  className="inline-flex h-10 items-center justify-center rounded-md border border-[#2B5C2B] px-8 text-sm font-medium text-[#2B5C2B] shadow-sm transition-colors hover:bg-[#F0F4F0] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2B5C2B]"
                  href="/contact"
                >
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t bg-[#F5F8F5]">
        <div className="container flex flex-col gap-2 sm:flex-row py-6 w-full items-center px-4 md:px-6">
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} Kisan Connect. All rights reserved.</p>
          <nav className="sm:ml-auto flex gap-4 sm:gap-6">
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Terms of Service
            </Link>
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Privacy
            </Link>
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Support
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}

