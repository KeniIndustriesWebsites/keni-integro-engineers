import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Get in touch with our experts today and let us help you find the perfect equipment for your construction
          needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild className="bg-yellow-500 hover:bg-yellow-600 text-black">
            <Link href="/quote">
              Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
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
        </div>
      </div>
    </section>
  )
}
