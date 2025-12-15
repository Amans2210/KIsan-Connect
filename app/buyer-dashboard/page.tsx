"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowUpRight, Leaf, MapPin, Calendar, DollarSign, Package } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

const cropListings = [
  {
    id: 1,
    name: "Organic Wheat",
    image: "https://images.unsplash.com/photo-1567012198443-1b0c41b6c3b5?w=800&auto=format&fit=crop&q=60",
    currentBid: 250,
    quantity: "500 tons",
    type: "Grain",
    qualityGrade: "A",
    location: "Punjab, India",
    farmerName: "Rajesh Kumar",
    thresholdPrice: 200,
    biddingBeginDate: "2025-03-01",
    biddingEndDate: "2025-03-15",
    biddingHistory: [
      { bidder: "Agro Corp", amount: 250, date: "2025-03-10" },
      { bidder: "FarmFresh Ltd", amount: 240, date: "2025-03-08" },
      { bidder: "GreenHarvest Inc", amount: 230, date: "2025-03-05" },
    ],
  },
  {
    id: 2,
    name: "Premium Basmati Rice",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=800&auto=format&fit=crop&q=60",
    currentBid: 350,
    quantity: "300 tons",
    type: "Grain",
    qualityGrade: "Premium",
    location: "Haryana, India",
    farmerName: "Amit Singh",
    thresholdPrice: 300,
    biddingBeginDate: "2025-03-05",
    biddingEndDate: "2025-03-20",
    biddingHistory: [
      { bidder: "RiceTraders Co", amount: 350, date: "2025-03-12" },
      { bidder: "AsianFlavors Ltd", amount: 340, date: "2025-03-10" },
      { bidder: "GlobalGrains Inc", amount: 330, date: "2025-03-08" },
    ],
  },
  {
    id: 3,
    name: "Fresh Tomatoes",
    image: "https://images.unsplash.com/photo-1546094098-3f2fef7b3c9e?w=800&auto=format&fit=crop&q=60",
    currentBid: 180,
    quantity: "50 tons",
    type: "Vegetable",
    qualityGrade: "B+",
    location: "Maharashtra, India",
    farmerName: "Priya Patil",
    thresholdPrice: 150,
    biddingBeginDate: "2025-03-10",
    biddingEndDate: "2025-03-25",
    biddingHistory: [
      { bidder: "FreshProduce Co", amount: 180, date: "2025-03-15" },
      { bidder: "VeggieMart Ltd", amount: 170, date: "2025-03-13" },
      { bidder: "GreenGrocer Inc", amount: 160, date: "2025-03-11" },
    ],
  },
  {
    id: 4,
    name: "Alphonso Mangoes",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=800&auto=format&fit=crop&q=60",
    currentBid: 500,
    quantity: "20 tons",
    type: "Fruit",
    qualityGrade: "Premium",
    location: "Gujarat, India",
    farmerName: "Suresh Patel",
    thresholdPrice: 450,
    biddingBeginDate: "2025-03-15",
    biddingEndDate: "2025-03-30",
    biddingHistory: [
      { bidder: "TropicalDelights Co", amount: 500, date: "2025-03-20" },
      { bidder: "FruitExports Ltd", amount: 480, date: "2025-03-18" },
      { bidder: "MangoKing Inc", amount: 470, date: "2025-03-16" },
    ],
  },
]

function CropCard({ crop }: { crop: typeof cropListings[0] }) {
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false)
  const [placeBidOpen, setPlaceBidOpen] = useState(false)
  const [imageError, setImageError] = useState(false)

  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-0">
        <div className="relative w-full h-48 bg-gray-100">
          <Image
            src={imageError ? "https://images.unsplash.com/photo-1567012198443-1b0c41b6c3b5?w=800&auto=format&fit=crop&q=60" : crop.image}
            alt={crop.name}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
            priority
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-lg mb-2">{crop.name}</CardTitle>
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Current Bid: ₹{crop.currentBid}</span>
          <span>{crop.quantity}</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Dialog open={viewDetailsOpen} onOpenChange={setViewDetailsOpen}>
          <DialogTrigger asChild>
            <Button className="w-full bg-[#2B5C2B] hover:bg-[#234A23]">
              View Details
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[625px] bg-white border shadow-lg opacity-100">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-[#2B5C2B]">{crop.name}</DialogTitle>
              <DialogDescription>Auction details and bidding information</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Tabs defaultValue="details">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="details">Crop Details</TabsTrigger>
                  <TabsTrigger value="history">Bidding History</TabsTrigger>
                </TabsList>
                <TabsContent value="details">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-[#2B5C2B]" />
                      <span className="text-sm">Type: {crop.type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-[#2B5C2B]" />
                      <span className="text-sm">Current Bid: ₹{crop.currentBid}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-[#2B5C2B]" />
                      <span className="text-sm">Quantity: {crop.quantity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#2B5C2B]" />
                      <span className="text-sm">Start: {crop.biddingBeginDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#2B5C2B]" />
                      <span className="text-sm">End: {crop.biddingEndDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Leaf className="h-4 w-4 text-[#2B5C2B]" />
                      <span className="text-sm">Quality: {crop.qualityGrade}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#2B5C2B]" />
                      <span className="text-sm">Location: {crop.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-[#2B5C2B]" />
                      <span className="text-sm">Threshold: ₹{crop.thresholdPrice}</span>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="history">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Bidder</TableHead>
                        <TableHead>Amount (₹)</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {crop.biddingHistory.map((bid, index) => (
                        <TableRow key={index}>
                          <TableCell>{bid.bidder}</TableCell>
                          <TableCell>{bid.amount}</TableCell>
                          <TableCell>{bid.date}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TabsContent>
              </Tabs>
            </div>
            <div className="flex justify-between">
              <Dialog open={placeBidOpen} onOpenChange={setPlaceBidOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">Place Bid</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] bg-white border shadow-lg opacity-100">
                  <DialogHeader>
                    <DialogTitle>Place Your Bid</DialogTitle>
                    <DialogDescription>
                      Enter your bid amount for {crop.name}. Current highest bid is ₹{crop.currentBid}.
                    </DialogDescription>
                  </DialogHeader>
                  <form className="grid gap-4 py-4" onSubmit={(e) => {
                    e.preventDefault()
                    const bidInput = document.getElementById("bidAmount") as HTMLInputElement
                    const bidAmount = parseInt(bidInput.value)
                    const minBid = crop.currentBid + 1
                    const maxBid = crop.currentBid * 2
                    
                    if (bidAmount < minBid) {
                      alert(`Bid amount must be at least ₹${minBid}`)
                      return
                    }
                    
                    if (bidAmount > maxBid) {
                      alert(`Bid amount cannot exceed ₹${maxBid}`)
                      return
                    }
                    
                    alert(`Bid placed successfully! Amount: ₹${bidAmount} for ${crop.quantity} of ${crop.name}`)
                    // Close both dialogs
                    setPlaceBidOpen(false)
                    setViewDetailsOpen(false)
                  }}>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="bidAmount" className="text-right">
                        Bid Amount (₹)
                      </Label>
                      <Input
                        id="bidAmount"
                        type="number"
                        min={crop.currentBid + 1}
                        max={crop.currentBid * 2}
                        step="1"
                        defaultValue={crop.currentBid + 10}
                        className="col-span-3"
                        placeholder={`Enter bid (₹${crop.currentBid + 1} - ₹${crop.currentBid * 2})`}
                        required
                      />
                    </div>
                    <div className="text-sm text-muted-foreground mt-2">
                      <p className="font-medium text-[#2B5C2B]">Minimum bid: ₹{crop.currentBid + 1}</p>
                      <p className="font-medium text-[#2B5C2B]">Maximum bid: ₹{crop.currentBid * 2}</p>
                      <p>Quantity: {crop.quantity}</p>
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button
                        type="submit"
                        className="bg-[#2B5C2B] hover:bg-[#234A23]"
                      >
                        Place Bid
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
              <Button variant="outline">Add to Watchlist</Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  )
}

export default function BuyerDashboardPage() {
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
          <h1 className="text-3xl font-bold mb-6 text-[#2B5C2B]">Crop Auctions</h1>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cropListings.map((crop) => (
              <CropCard key={crop.id} crop={crop} />
            ))}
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

