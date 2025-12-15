"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Leaf, Check, X } from "lucide-react"
import Link from "next/link"

// Mock data for payment history
const paymentHistory = [
  {
    id: 1,
    date: "2025-03-15",
    listingId: "LID001",
    amount: 26000,
    status: "Successful",
    cropType: "Organic Wheat",
  },
  {
    id: 2,
    date: "2025-03-10",
    listingId: "LID002",
    amount: 17000,
    status: "Failed",
    cropType: "Basmati Rice",
  },
  {
    id: 3,
    date: "2025-03-05",
    listingId: "LID003",
    amount: 3500,
    status: "Successful",
    cropType: "Fresh Tomatoes",
  },
  {
    id: 4,
    date: "2025-02-28",
    listingId: "LID004",
    amount: 42000,
    status: "Successful",
    cropType: "Alphonso Mangoes",
  },
  {
    id: 5,
    date: "2025-02-20",
    listingId: "LID005",
    amount: 8500,
    status: "Failed",
    cropType: "Organic Potatoes",
  },
]

export default function PaymentHistoryPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-[#2B5C2B]" />
            <span className="text-xl font-bold text-[#2B5C2B]">Kisan Connect</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="/buyer-dashboard">
              Auctions
            </Link>
            <Link
              className="text-sm font-medium hover:underline underline-offset-4"
              href="/buyer-dashboard/active-bids"
            >
              Active Bids
            </Link>
            <Link
              className="text-sm font-medium hover:underline underline-offset-4"
              href="/buyer-dashboard/payment-history"
            >
              Payment History
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="container px-4 md:px-6 py-6 md:py-10">
          <h1 className="text-3xl font-bold mb-6 text-[#2B5C2B]">Payment History</h1>
          <div className="rounded-lg border shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Listing ID</TableHead>
                  <TableHead>Crop Type</TableHead>
                  <TableHead>Amount (₹)</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentHistory.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>{payment.listingId}</TableCell>
                    <TableCell>{payment.cropType}</TableCell>
                    <TableCell>{payment.amount}</TableCell>
                    <TableCell>
                      <span
                        className={`flex items-center ${
                          payment.status === "Successful" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {payment.status === "Successful" ? (
                          <Check className="w-4 h-4 mr-1" />
                        ) : (
                          <X className="w-4 h-4 mr-1" />
                        )}
                        {payment.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </main>
      <footer className="border-t">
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

