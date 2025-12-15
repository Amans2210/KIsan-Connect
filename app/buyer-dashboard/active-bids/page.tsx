"use client"

import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Leaf } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface Bid {
  id: number;
  cropType: string;
  bidPrice: number;
  quantity: string;
  totalCost: number;
  harvestDate: string;
  paymentStatus: string;
  isWinning: boolean;
}

// Mock data for active bids
const activeBids: Bid[] = [
  {
    id: 1,
    cropType: "Organic Wheat",
    bidPrice: 260,
    quantity: "100 tons",
    totalCost: 26000,
    harvestDate: "2025-07-15",
    paymentStatus: "Pending",
    isWinning: true,
  },
  {
    id: 2,
    cropType: "Basmati Rice",
    bidPrice: 340,
    quantity: "50 tons",
    totalCost: 17000,
    harvestDate: "2025-08-20",
    paymentStatus: "Pending",
    isWinning: false,
  },
  {
    id: 3,
    cropType: "Fresh Tomatoes",
    bidPrice: 175,
    quantity: "20 tons",
    totalCost: 3500,
    harvestDate: "2025-06-10",
    paymentStatus: "Pending",
    isWinning: true,
  },
]

export default function ActiveBidsPage() {
  const [selectedBid, setSelectedBid] = useState<Bid | null>(null)
  const [bids, setBids] = useState<Bid[]>(activeBids)

  const handleBidUpgrade = (bidId: number, newBidAmount: number) => {
    setBids(bids.map(bid => {
      if (bid.id === bidId) {
        return {
          ...bid,
          bidPrice: newBidAmount,
          totalCost: newBidAmount * parseInt(bid.quantity),
          isWinning: newBidAmount > 600 // 600 is current highest bid
        }
      }
      return bid
    }))
  }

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
          <h1 className="text-3xl font-bold mb-6 text-[#2B5C2B]">Active Bids</h1>
          <div className="rounded-lg border shadow-sm">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Crop Type</TableHead>
                  <TableHead>Bid Price (₹)</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Total Cost (₹)</TableHead>
                  <TableHead>Expected Harvest</TableHead>
                  <TableHead>Payment Status</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bids.map((bid) => (
                  <TableRow key={bid.id} className={bid.isWinning ? "bg-green-50" : ""}>
                    <TableCell className="font-medium">{bid.cropType}</TableCell>
                    <TableCell>{bid.bidPrice}</TableCell>
                    <TableCell>{bid.quantity}</TableCell>
                    <TableCell>{bid.totalCost}</TableCell>
                    <TableCell>{bid.harvestDate}</TableCell>
                    <TableCell>{bid.paymentStatus}</TableCell>
                    <TableCell className={bid.isWinning ? "text-green-600 font-semibold" : "text-yellow-600"}>
                      {bid.isWinning ? "Currently Winning" : "Outbid"}
                    </TableCell>
                    <TableCell>
                      {bid.isWinning ? (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedBid(bid)}>
                              Complete Payment
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                              <DialogTitle>Complete Payment</DialogTitle>
                              <DialogDescription>
                                Enter your payment details to complete the transaction for {selectedBid?.cropType}.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="cardNumber" className="text-right">
                                  Card Number
                                </Label>
                                <Input id="cardNumber" className="col-span-3" />
                              </div>
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="expiryDate" className="text-right">
                                  Expiry Date
                                </Label>
                                <Input id="expiryDate" className="col-span-3" />
                              </div>
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="cvv" className="text-right">
                                  CVV
                                </Label>
                                <Input id="cvv" className="col-span-3" />
                              </div>
                            </div>
                            <div className="flex justify-between">
                              <Button variant="outline">Cancel</Button>
                              <Button className="bg-[#2B5C2B] hover:bg-[#234A23]">Pay ₹{selectedBid?.totalCost}</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      ) : (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="bg-yellow-50 hover:bg-yellow-100">
                              Upgrade Bid
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[425px] bg-white border shadow-lg opacity-100">
                            <DialogHeader>
                              <DialogTitle>Upgrade Your Bid</DialogTitle>
                              <DialogDescription>
                                Enter a new bid amount for {bid.cropType}. Current highest bid is ₹600.
                              </DialogDescription>
                            </DialogHeader>
                            <form className="grid gap-4 py-4" onSubmit={(e) => {
                              e.preventDefault()
                              const bidInput = document.getElementById("upgradeBidAmount") as HTMLInputElement
                              const bidAmount = parseInt(bidInput.value)
                              const minBid = 601
                              const maxBid = bid.bidPrice * 2
                              
                              if (bidAmount < minBid) {
                                alert(`Bid amount must be at least ₹${minBid}`)
                                return
                              }
                              
                              if (bidAmount > maxBid) {
                                alert(`Bid amount cannot exceed ₹${maxBid}`)
                                return
                              }
                              
                              handleBidUpgrade(bid.id, bidAmount)
                              alert(`Bid upgraded successfully! New amount: ₹${bidAmount} for ${bid.quantity} of ${bid.cropType}`)
                            }}>
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="upgradeBidAmount" className="text-right">
                                  New Bid Amount (₹)
                                </Label>
                                <Input
                                  id="upgradeBidAmount"
                                  type="number"
                                  min={601}
                                  max={bid.bidPrice * 2}
                                  step="1"
                                  defaultValue={620}
                                  className="col-span-3"
                                  placeholder="Enter bid (₹601)"
                                  required
                                />
                              </div>
                              <div className="text-sm text-muted-foreground mt-2">
                                <p className="font-medium text-[#2B5C2B]">Current highest bid: ₹600</p>
                                <p>Quantity: {bid.quantity}</p>
                              </div>
                              <div className="flex justify-end gap-2 mt-4">
                                <Button variant="outline">Cancel</Button>
                                <Button
                                  type="submit"
                                  className="bg-[#2B5C2B] hover:bg-[#234A23]"
                                >
                                  Upgrade Bid
                                </Button>
                              </div>
                            </form>
                          </DialogContent>
                        </Dialog>
                      )}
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

