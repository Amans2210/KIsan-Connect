"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sprout, Sun, Tractor, Building2, Shield, ClipboardCheck } from "lucide-react"

export default function SignUpPage() {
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
      <main className="flex-1 container max-w-4xl mx-auto px-4 py-8 md:py-16">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#2B5C2B] mb-2">Join Kisan Connect</h1>
          <p className="text-gray-600">Choose your role to get started</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Link href="/signup/farmer" className="block">
            <Button
              variant="outline"
              className="w-full h-auto py-8 flex flex-col items-center justify-center gap-4 border-2 border-[#2B5C2B] hover:bg-[#2B5C2B] hover:text-white transition-colors"
            >
              <Tractor className="h-12 w-12" />
              <span className="text-xl font-semibold">I'm a Farmer</span>
            </Button>
          </Link>
          <Link href="/signup/buyer" className="block">
            <Button
              variant="outline"
              className="w-full h-auto py-8 flex flex-col items-center justify-center gap-4 border-2 border-[#2B5C2B] hover:bg-[#2B5C2B] hover:text-white transition-colors"
            >
              <Building2 className="h-12 w-12" />
              <span className="text-xl font-semibold">I'm a Bulk Buyer</span>
            </Button>
          </Link>
          <Link href="/signup/inspector" className="block">
            <Button
              variant="outline"
              className="w-full h-auto py-8 flex flex-col items-center justify-center gap-4 border-2 border-[#2B5C2B] hover:bg-[#2B5C2B] hover:text-white transition-colors"
            >
              <ClipboardCheck className="h-12 w-12" />
              <span className="text-xl font-semibold">I'm an Inspector</span>
            </Button>
          </Link>
        </div>
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="text-[#2B5C2B] hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </main>
      <footer className="border-t bg-white">
        <div className="container flex flex-col gap-2 sm:flex-row py-6 w-full items-center px-4 md:px-6">
          <p className="text-xs text-gray-600">© 2025 Kisan Connect. All rights reserved.</p>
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

