"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Leaf, Sprout, CheckCircle } from "lucide-react"
import Link from "next/link"

// Mock data for farmer's listings
const farmerListings = [
  {
    id: 1,
    cropType: "Organic Wheat",
    quantity: "500 tons",
    currentBid: 250,
    biddingStartTime: "2025-03-01 09:00 AM",
    biddingEndTime: "2025-03-15 06:00 PM",
    qualityGrade: "A",
    location: "Punjab, India",
  },
  {
    id: 2,
    cropType: "Basmati Rice",
    quantity: "300 tons",
    currentBid: 350,
    biddingStartTime: "2025-03-05 10:00 AM",
    biddingEndTime: "2025-03-20 05:00 PM",
    qualityGrade: "Premium",
    location: "Haryana, India",
  },
  {
    id: 3,
    cropType: "Fresh Tomatoes",
    quantity: "50 tons",
    currentBid: 180,
    biddingStartTime: "2025-03-10 08:00 AM",
    biddingEndTime: "2025-03-25 04:00 PM",
    qualityGrade: "B+",
    location: "Maharashtra, India",
  },
]

export default function FarmerDashboardPage() {
  const activeListings = farmerListings.length
  const completedAuctions = 15 // This would typically come from your backend

  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-[#2B5C2B]" />
            <span className="text-xl font-bold text-[#2B5C2B]">Kisan Connect</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link className="text-sm font-medium hover:underline underline-offset-4" href="/farmer-dashboard">
              Dashboard
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="container px-4 md:px-6 py-6 md:py-10">
          <h1 className="text-3xl font-bold mb-6 text-[#2B5C2B]">Farmer Dashboard</h1>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
                <Sprout className="h-4 w-4 text-[#2B5C2B]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeListings}</div>
                <p className="text-xs text-muted-foreground">
                  {activeListings === 1 ? "Crop currently" : "Crops currently"} in auction
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completed Auctions</CardTitle>
                <CheckCircle className="h-4 w-4 text-[#2B5C2B]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{completedAuctions}</div>
                <p className="text-xs text-muted-foreground">Total auctions completed to date</p>
              </CardContent>
            </Card>
          </div>

          <h2 className="text-2xl font-semibold mb-4 text-[#2B5C2B]">Active Listings</h2>
          <div className="rounded-lg border shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Crop Type</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Current Bid (₹)</TableHead>
                  <TableHead>Bidding Start</TableHead>
                  <TableHead>Bidding End</TableHead>
                  <TableHead>Quality Grade</TableHead>
                  <TableHead>Location</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {farmerListings.map((listing) => (
                  <TableRow key={listing.id}>
                    <TableCell className="font-medium">{listing.cropType}</TableCell>
                    <TableCell>{listing.quantity}</TableCell>
                    <TableCell>{listing.currentBid}</TableCell>
                    <TableCell>{listing.biddingStartTime}</TableCell>
                    <TableCell>{listing.biddingEndTime}</TableCell>
                    <TableCell>{listing.qualityGrade}</TableCell>
                    <TableCell>{listing.location}</TableCell>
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

