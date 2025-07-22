import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative container mx-auto px-4 py-20 lg:py-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Construction Machinery <span className="text-yellow-400">Rental</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                Access premium construction machinery with flexible rental terms. From excavators to cranes, we provide
                reliable equipment to power your projects.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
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
                <Link href="/quote">Get Free Quote</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                <span className="text-blue-100">24/7 Support</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                <span className="text-blue-100">Flexible Terms</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-yellow-400 flex-shrink-0" />
                <span className="text-blue-100">Expert Operators</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white/10 backdrop-blur-sm border border-white/20">
              <img
                src="https://www.accurainfracon.com/assets/img/construction-equipment.webp"
                alt="Construction Equipment"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-yellow-500 text-black p-6 rounded-xl shadow-xl">
              <div className="text-3xl font-bold">500+</div>
              <div className="text-sm font-medium">Projects Completed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
