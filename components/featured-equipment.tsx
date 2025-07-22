'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, MapPin } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const featuredEquipment = [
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

export function FeaturedEquipment() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Equipment</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our premium collection of construction machinery, maintained to the highest standards and ready for
            your projects.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {featuredEquipment.map((equipment) => (
            <motion.div
              key={equipment.id}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="relative">
                    <motion.img
                      src={equipment.image || "/placeholder.svg"}
                      alt={equipment.name}
                      className="w-full h-48 object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    />
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Badge
                        className={`absolute top-4 right-4 ${
                          equipment.availability === "Available"
                            ? "bg-green-500 hover:bg-green-600"
                            : "bg-red-500 hover:bg-red-600"
                        }`}
                      >
                        {equipment.availability}
                      </Badge>
                    </motion.div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="mb-4">
                    <Badge variant="secondary" className="mb-2">
                      {equipment.category}
                    </Badge>
                    <CardTitle className="text-xl mb-2">{equipment.name}</CardTitle>
                    <motion.div 
                      className="flex items-center text-sm text-gray-600 mb-3"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <MapPin className="h-4 w-4 mr-1" />
                      {equipment.location}
                    </motion.div>
                  </div>

                  <div className="space-y-2 mb-4">
                    {equipment.specifications.map((spec, index) => (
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
                  </div>

                  <motion.div 
                    className="space-y-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Daily:</span>
                      <span className="font-semibold text-blue-600">{equipment.dailyRate}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Weekly:</span>
                      <span className="font-semibold text-blue-600">{equipment.weeklyRate}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Monthly:</span>
                      <span className="font-semibold text-blue-600">{equipment.monthlyRate}</span>
                    </div>
                  </motion.div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button asChild className="w-full">
                    <Link href={`/equipment/${equipment.id}`}>
                      View Details <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Button size="lg" asChild>
            <Link href="/equipment">
              View All Equipment <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
