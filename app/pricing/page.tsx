import PricingPlans from "@/components/pricing-plans"

export default function Pricing() {
  return (
    <div className="relative min-h-screen bg-[url('/images/background.jpg')] bg-cover bg-center flex items-center justify-center py-12">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 w-full max-w-6xl px-4">
        <PricingPlans />
      </div>
    </div>
  )
}

