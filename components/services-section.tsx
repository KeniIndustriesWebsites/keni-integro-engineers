'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, Wrench, Clock, Shield, Users, MapPin } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const services = [
  {
    icon: Truck,
    title: "Equipment Delivery",
    description: "Fast and reliable delivery of construction equipment directly to your project site across Delhi NCR.",
  },
  {
    icon: Wrench,
    title: "Maintenance Support",
    description:
      "Comprehensive maintenance and repair services to ensure your rented equipment operates at peak performance.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Round-the-clock support and emergency services to keep your projects running without interruption.",
  },
  {
    icon: Shield,
    title: "Insurance Coverage",
    description: "Complete insurance coverage for all rented equipment, providing peace of mind for your operations.",
  },
  {
    icon: Users,
    title: "Operator Training",
    description: "Professional training programs for your operators to ensure safe and efficient equipment operation.",
  },
  {
    icon: MapPin,
    title: "Site Assessment",
    description:
      "Expert site evaluation to recommend the most suitable equipment for your specific project requirements.",
  },
]

export function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Beyond equipment rental, we provide comprehensive support services to ensure your construction projects
            succeed.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <motion.div 
                    className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4"
                    variants={iconVariants}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 360,
                      transition: { duration: 0.8 }
                    }}
                  >
                    <service.icon className="h-8 w-8 text-blue-600" />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </motion.div>
                </CardHeader>
                <CardContent>
                  <motion.p 
                    className="text-gray-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    {service.description}
                  </motion.p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
