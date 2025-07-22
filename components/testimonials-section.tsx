import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "Kumar Construction Ltd.",
    rating: 5,
    text: "Integro Engineers provided excellent service for our residential project. The excavator was in perfect condition and delivered on time. Highly recommended!",
  },
  {
    name: "Priya Sharma",
    company: "Sharma Infrastructure",
    rating: 5,
    text: "Professional service and competitive pricing. Their 24/7 support helped us complete our project ahead of schedule. Will definitely use their services again.",
  },
  {
    name: "Amit Patel",
    company: "Patel Developers",
    rating: 5,
    text: "The quality of equipment and customer service is outstanding. They understand the construction industry and provide exactly what we need.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about our services.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.company}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
