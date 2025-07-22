import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, Wrench, Clock, Shield, Users, MapPin } from "lucide-react"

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
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Beyond equipment rental, we provide comprehensive support services to ensure your construction projects
            succeed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <service.icon className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
