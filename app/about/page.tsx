'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, Shield, Target, Heart, Zap, CheckCircle, Phone } from "lucide-react"
import Link from "next/link"
import { motion, Variants } from "framer-motion"

export default function AboutPage() {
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
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const scaleIn: Variants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  }

  const values = [
    {
      icon: Shield,
      title: "Reliability",
      description: "We provide dependable equipment and services you can count on for every project.",
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Your success is our priority. We go above and beyond to meet your needs.",
    },
    {
      icon: Award,
      title: "Quality Excellence",
      description: "We maintain the highest standards in equipment quality and service delivery.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We embrace modern technology and innovative solutions for better efficiency.",
    },
  ]

  const achievements = [
    { number: "500+", label: "Projects Completed" },
    { number: "50+", label: "Equipment Fleet" },
    { number: "10+", label: "Years Experience" },
    { number: "99.5%", label: "Customer Satisfaction" },
  ]

  const teamMembers = [
    {
      name: "Sahil Kumar",
      position: "Director & Founder",
      description:
        "Leading the company with over 10 years of experience in construction equipment and project management.",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Rajesh Patel",
      position: "Operations Manager",
      description: "Ensures smooth operations and equipment maintenance with expertise in heavy machinery.",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Priya Sharma",
      position: "Customer Relations Head",
      description: "Dedicated to providing exceptional customer service and building lasting relationships.",
      image: "/placeholder.svg?height=300&width=300",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              About <span className="text-yellow-400">Integro Engineers</span>
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
              Empowering construction projects across Delhi NCR with premium equipment rental services, professional
              expertise, and unwavering commitment to excellence.
            </p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn}>
                <Button size="lg" asChild className="bg-yellow-500 hover:bg-yellow-600 text-black">
                  <Link href="/equipment">Explore Equipment</Link>
                </Button>
              </motion.div>
              <motion.div variants={fadeIn}>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
                >
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">Our Story</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Building Dreams, One Project at a Time
              </h2>
              <motion.div 
                className="space-y-4 text-gray-600 text-lg"
                variants={staggerContainer}
              >
                <motion.p variants={fadeIn}>
                  Founded with a vision to revolutionize the construction equipment rental industry, Integro Engineers &
                  Constructions Private Limited has been serving the Delhi NCR region with distinction and dedication.
                </motion.p>
                <motion.p variants={fadeIn}>
                  Our journey began with a simple belief: every construction project, regardless of size, deserves
                  access to premium quality equipment and professional support. Today, we stand as a trusted partner to
                  contractors, builders, and developers across the region.
                </motion.p>
                <motion.p variants={fadeIn}>
                  With our extensive fleet of modern construction machinery and a team of experienced professionals,
                  we've successfully supported over 500 projects, from residential developments to large-scale
                  infrastructure initiatives.
                </motion.p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission & Vision</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Driving the construction industry forward with innovative solutions and unwavering commitment
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={scaleIn}>
              <Card className="bg-white hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <motion.div 
                    className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <Target className="h-8 w-8 text-white" />
                  </motion.div>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 text-lg leading-relaxed">
                    To provide reliable, high-quality construction equipment rental services that empower our clients to
                    complete their projects efficiently, safely, and within budget.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={scaleIn}>
              <Card className="bg-white hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <motion.div 
                    className="mx-auto w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mb-4"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <Zap className="h-8 w-8 text-white" />
                  </motion.div>
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 text-lg leading-relaxed">
                    To become the leading construction equipment rental company in North India, recognized for our
                    comprehensive fleet, cutting-edge technology, and customer-centric approach.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and define who we are as a company
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div 
                key={index}
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <motion.div 
                      className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6"
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      <value.icon className="h-8 w-8 text-blue-600" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-4xl font-bold mb-4">Our Achievements</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence and customer satisfaction
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {achievements.map((achievement, index) => (
              <motion.div 
                key={index} 
                className="text-center"
                variants={scaleIn}
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="text-4xl lg:text-5xl font-bold text-yellow-400 mb-2">{achievement.number}</div>
                <div className="text-lg text-blue-100">{achievement.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Integro Engineers?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover what sets us apart in the construction equipment rental industry
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Map through the features */}
            {[1, 2, 3, 4, 5, 6].map((_, index) => (
              <motion.div 
                key={index}
                className="flex items-start space-x-4"
                variants={fadeIn}
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {["Modern Equipment Fleet", "24/7 Support", "Competitive Pricing", "Expert Operators", "Flexible Terms", "Quick Delivery"][index]}
                  </h3>
                  <p className="text-gray-600">
                    {[
                      "Latest models from top manufacturers, regularly maintained and updated",
                      "Round-the-clock customer support and emergency assistance",
                      "Best rates in the market with transparent, no-hidden-cost pricing",
                      "Skilled and certified operators available for complex projects",
                      "Customizable rental periods from daily to long-term contracts",
                      "Fast equipment deployment across Delhi NCR within 24 hours"
                    ][index]}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Work With Us?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied customers who trust Integro Engineers for their construction equipment needs
            </p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                <Link href="tel:+919053154053">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
