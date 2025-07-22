import { Card, CardContent } from "@/components/ui/card"
import { Award, Clock, DollarSign, Headphones } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "All our equipment undergoes rigorous maintenance and quality checks",
    stat: "99.5%",
    statLabel: "Uptime Rate",
  },
  {
    icon: Clock,
    title: "Quick Delivery",
    description: "Fast deployment of equipment to your site within 24 hours",
    stat: "24hrs",
    statLabel: "Delivery Time",
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    description: "Best rates in the market with flexible payment options",
    stat: "30%",
    statLabel: "Cost Savings",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Dedicated support team available round the clock",
    stat: "24/7",
    statLabel: "Support Available",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Integro Engineers?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            With years of experience in the construction industry, we understand what it takes to keep your projects
            moving forward.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-blue-600 mb-1">{feature.stat}</div>
                  <div className="text-sm text-gray-500">{feature.statLabel}</div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
