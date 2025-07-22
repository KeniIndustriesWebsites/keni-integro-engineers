"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, ArrowRight, Phone } from "lucide-react"
import { motion, Variants, AnimatePresence } from "framer-motion"
import Link from "next/link"

const equipment = [
  {
    id: 1,
    name: "CAT 320D Excavator",
    category: "Excavators",
    image: "https://s7d2.scene7.com/is/image/Caterpillar/C778438",
    dailyRate: "₹8,500",
    weeklyRate: "₹55,000",
    monthlyRate: "₹2,00,000",
    specifications: ["20-ton operating weight", "1.2m³ bucket capacity", "GPS tracking"],
    availability: "Available",
    location: "Delhi NCR",
    type: "Heavy Machinery",
    size: "Large",
  },
  {
    id: 2,
    name: "Komatsu PC200 Excavator",
    category: "Excavators",
    image: "https://www.komatsuindia.in/templates/mdestemplate/images/PC210-10M0,%20PC210LC-10M0.jpg",
    dailyRate: "₹7,800",
    weeklyRate: "₹50,000",
    monthlyRate: "₹1,85,000",
    specifications: ["22-ton operating weight", "1.0m³ bucket capacity", "Fuel efficient"],
    availability: "Available",
    location: "Delhi NCR",
    type: "Heavy Machinery",
    size: "Large",
  },
  {
    id: 3,
    name: "JCB 3DX Backhoe Loader",
    category: "Backhoe Loaders",
    image: "https://machanx.com/_next/image?url=https%3A%2F%2Fik.imagekit.io%2Flgpj2hvzf%2Fproduct%2FJCB_backhoe_loader_3dx_supr_1VVODIKWo.jpg&w=3840&q=75",
    dailyRate: "₹4,500",
    weeklyRate: "₹28,000",
    monthlyRate: "₹1,05,000",
    specifications: ["4WD capability", "0.3m³ bucket capacity", "Versatile operation"],
    availability: "Available",
    location: "Delhi NCR",
    type: "Medium Machinery",
    size: "Medium",
  },
  {
    id: 4,
    name: "Tata Hitachi EX200 LC",
    category: "Excavators",
    image: "https://www.psnce.com/products/670H-thumb.jpg",
    dailyRate: "₹7,200",
    weeklyRate: "₹46,000",
    monthlyRate: "₹1,70,000",
    specifications: ["21-ton operating weight", "1.1m³ bucket capacity", "Low maintenance"],
    availability: "Rented",
    location: "Delhi NCR",
    type: "Heavy Machinery",
    size: "Large",
  },
  {
    id: 5,
    name: "Mahindra EarthMaster VX",
    category: "Backhoe Loaders",
    image: "https://5.imimg.com/data5/VX/BS/CH/GLADMIN-12/backhoei.jpg",
    dailyRate: "₹4,200",
    weeklyRate: "₹26,000",
    monthlyRate: "₹98,000",
    specifications: ["75 HP engine", "0.28m³ bucket capacity", "4WD system"],
    availability: "Available",
    location: "Delhi NCR",
    type: "Medium Machinery",
    size: "Medium",
  },
  {
    id: 6,
    name: "Volvo EC210B Excavator",
    category: "Excavators",
    image: "https://5.imimg.com/data5/OB/PD/OB/GLADMIN-140/volvo-ec210b-crawler-excavator-22-ton-167-hp.jpg",
    dailyRate: "₹8,800",
    weeklyRate: "₹58,000",
    monthlyRate: "₹2,10,000",
    specifications: ["21-ton operating weight", "1.15m³ bucket capacity", "Advanced hydraulics"],
    availability: "Available",
    location: "Delhi NCR",
    type: "Heavy Machinery",
    size: "Large",
  },
  {
    id: 7,
    name: "Liebherr LTM 1200 Mobile Crane",
    category: "Cranes",
    image: "https://gruest.com/images/equipamentos/liebherr-ltm-1200-51-200-ton-1.jpg",
    dailyRate: "₹45,000",
    weeklyRate: "₹2,80,000",
    monthlyRate: "₹10,00,000",
    specifications: [
      "200-ton lifting capacity",
      "72m telescopic boom",
      "All-terrain mobility",
      "Advanced safety systems"
    ],
    availability: "Available",
    location: "Delhi NCR",
    type: "Heavy Machinery",
    size: "Large",
  },
  {
    id: 8,
    name: "SANY SCC8000A Crawler Crane",
    category: "Cranes",
    image: "https://sanyglobal-img.sany.com.cn/product/goods/20220517/SCC8000A_1632121715176-160843.jpg?x-oss-process=image/format,webp",
    dailyRate: "₹55,000",
    weeklyRate: "₹3,50,000",
    monthlyRate: "₹12,00,000",
    specifications: [
      "800-ton maximum lifting capacity",
      "Main boom length 90m",
      "Hydraulic power system",
      "Smart operation system"
    ],
    availability: "Available",
    location: "Delhi NCR",
    type: "Heavy Machinery",
    size: "Large",
  },
  {
    id: 9,
    name: "Caterpillar D9 Bulldozer",
    category: "Bulldozers",
    image: "https://s7d2.scene7.com/is/image/Caterpillar/CM20200818-ff27f-bfe0a",
    dailyRate: "₹35,000",
    weeklyRate: "₹2,20,000",
    monthlyRate: "₹8,00,000",
    specifications: [
      "410 HP engine power",
      "Semi-U blade capacity 13.5m³",
      "Operating weight 49 tons",
      "GPS grade control"
    ],
    availability: "Available",
    location: "Delhi NCR",
    type: "Heavy Machinery",
    size: "Large",
  },
  {
    id: 10,
    name: "Komatsu D155AX Bulldozer",
    category: "Bulldozers",
    image: "https://www.komatsu.com/content/dam/komatsu/websites/en-us/equipment-product/marketing/dozers/crawler-dozers/d155/809450_dozer-d155ax-literature-link-a-mg-5126cut-web.jpg",
    dailyRate: "₹32,000",
    weeklyRate: "₹2,00,000",
    monthlyRate: "₹7,50,000",
    specifications: [
      "360 HP engine power",
      "Sigma dozer blade 9.4m³",
      "Operating weight 39.5 tons",
      "Hydrostatic steering system"
    ],
    availability: "Available",
    location: "Delhi NCR",
    type: "Heavy Machinery",
    size: "Large",
  }
]

export default function EquipmentPage() {
  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  }

  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [sizeFilter, setSizeFilter] = useState("all")
  const [availabilityFilter, setAvailabilityFilter] = useState("all")

  const filteredEquipment = equipment.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    const matchesSize = sizeFilter === "all" || item.size === sizeFilter
    const matchesAvailability = availabilityFilter === "all" || item.availability === availabilityFilter

    return matchesSearch && matchesCategory && matchesSize && matchesAvailability
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <motion.div 
        className="bg-white shadow-sm"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Construction Equipment</h1>
          <p className="text-xl text-gray-600">Find the perfect machinery for your construction project</p>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <motion.div 
          className="bg-white rounded-lg shadow-sm p-6 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            <motion.div 
              className="relative lg:col-span-2"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search equipment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Excavators">Excavators</SelectItem>
                  <SelectItem value="Backhoe Loaders">Backhoe Loaders</SelectItem>
                  <SelectItem value="Cranes">Cranes</SelectItem>
                  <SelectItem value="Bulldozers">Bulldozers</SelectItem>
                </SelectContent>
              </Select>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
              <Select value={sizeFilter} onValueChange={setSizeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sizes</SelectItem>
                  <SelectItem value="Small">Small</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Large">Large</SelectItem>
                </SelectContent>
              </Select>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
              <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Rented">Rented</SelectItem>
                </SelectContent>
              </Select>
            </motion.div>
          </div>
        </motion.div>

        {/* Results */}
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-gray-600">
            Showing {filteredEquipment.length} of {equipment.length} equipment
          </p>
        </motion.div>

        {/* Equipment Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {filteredEquipment.map((item) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                layout
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardHeader className="p-0">
                    <div className="relative">
                      <motion.img 
                        src={item.image || "/placeholder.svg"} 
                        alt={item.name} 
                        className="w-full h-48 object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      />
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <Badge
                          className={`absolute top-4 right-4 ${
                            item.availability === "Available"
                              ? "bg-green-500 hover:bg-green-600"
                              : "bg-red-500 hover:bg-red-600"
                          }`}
                        >
                          {item.availability}
                        </Badge>
                      </motion.div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <motion.div 
                      className="mb-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Badge variant="secondary" className="mb-2">
                        {item.category}
                      </Badge>
                      <CardTitle className="text-xl mb-2">{item.name}</CardTitle>
                      <motion.div 
                        className="flex items-center text-sm text-gray-600 mb-3"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <MapPin className="h-4 w-4 mr-1" />
                        {item.location}
                      </motion.div>
                    </motion.div>

                    <motion.div 
                      className="space-y-2 mb-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      {item.specifications.map((spec, index) => (
                        <motion.div 
                          key={index} 
                          className="text-sm text-gray-600 flex items-center"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * index }}
                        >
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                          {spec}
                        </motion.div>
                      ))}
                    </motion.div>

                    <motion.div 
                      className="space-y-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Daily:</span>
                        <span className="font-semibold text-blue-600">{item.dailyRate}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Weekly:</span>
                        <span className="font-semibold text-blue-600">{item.weeklyRate}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Monthly:</span>
                        <span className="font-semibold text-blue-600">{item.monthlyRate}</span>
                      </div>
                    </motion.div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="w-full"
                    >
                      <Button asChild className="w-full">
                        <a href="tel:+919053154053">
                          <Phone className="mr-2 h-4 w-4" />
                          Call Now: +91 9053154053
                        </a>
                      </Button>
                    </motion.div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredEquipment.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-500 text-lg">No equipment found matching your criteria.</p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setCategoryFilter("all")
                  setSizeFilter("all")
                  setAvailabilityFilter("all")
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
