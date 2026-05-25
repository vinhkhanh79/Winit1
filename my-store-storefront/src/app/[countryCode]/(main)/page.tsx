import { Metadata } from "next"

import Hero from "@modules/home/components/hero"
import Introduction from "@modules/home/components/Introduction"
import ProductGrid from "@modules/home/components/ProductGrid"
import Pricing from "@modules/home/components/Pricing"
import Testimonials from "@modules/home/components/Testimonials"
import Blog from "@modules/home/components/Blog"
import ContactForm from "@modules/home/components/ContactForm"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Medusa Next.js Starter Template",
  description:
    "A performant frontend ecommerce starter template with Next.js 15 and Medusa.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  return (
    <>
      <Hero />
      <Introduction />
      <ProductGrid region={region} />
      <Pricing />
      <Testimonials />
      <Blog />
      <ContactForm />
    </>
  )
}
