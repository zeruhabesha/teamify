import Link from "next/link"

export default function Footer() {
  return (
    <footer className="absolute bottom-0 left-0 right-0 py-4 px-6 z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="text-white text-sm mb-2 md:mb-0">
          <Link href="/terms" className="hover:text-amber-500 transition">
            Terms & Conditions
          </Link>
        </div>
        <div className="text-white text-sm">
          <Link href="/privacy" className="hover:text-amber-500 transition">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}

