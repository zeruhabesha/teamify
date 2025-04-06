import Link from "next/link"

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[url('/images/background.jpg')] bg-cover bg-center flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Welcome to Teamify</h1>
        <p className="text-xl md:text-2xl mb-8">Streamline your team collaboration</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-md transition"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="bg-transparent hover:bg-white/10 border border-white text-white font-bold py-3 px-8 rounded-md transition"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}

