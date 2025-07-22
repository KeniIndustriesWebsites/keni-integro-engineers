'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function HeroSection() {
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

  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative container mx-auto px-4 py-20 lg:py-10">
        <motion.div 
          className="grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="space-y-8">
            <motion.div className="space-y-4" variants={itemVariants}>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Construction Machinery <span className="text-yellow-400">Rental</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                Access premium construction machinery with flexible rental terms. From excavators to cranes, we provide
                reliable equipment to power your projects.
              </p>
            </motion.div>

            <motion.div className="flex flex-col sm:flex-row gap-4" variants={itemVariants}>
              <Button size="lg" asChild className="bg-yellow-500 hover:bg-yellow-600 text-black">
                <Link href="/equipment">
                  Browse Equipment <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
              </Button>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8"
              variants={itemVariants}
            >
              <motion.div 
                className="flex items-center space-x-3"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                <span className="text-blue-100">24/7 Support</span>
              </motion.div>
              <motion.div 
                className="flex items-center space-x-3"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                <span className="text-blue-100">Flexible Terms</span>
              </motion.div>
              <motion.div 
                className="flex items-center space-x-3"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                <span className="text-blue-100">Expert Operators</span>
              </motion.div>
            </motion.div>
          </div>

          <motion.div 
            className="relative"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-white/10 backdrop-blur-sm border border-white/20">
              <img
                src="https://www.accurainfracon.com/assets/img/construction-equipment.webp"
                alt="Construction Equipment"
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div 
              className="absolute -bottom-6 -left-6 bg-yellow-500 text-black p-6 rounded-xl shadow-xl"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
            >
              <div className="text-3xl font-bold">500+</div>
              <div className="text-sm font-medium">Projects Completed</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
