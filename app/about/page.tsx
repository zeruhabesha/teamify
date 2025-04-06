import Image from "next/image"
import Link from "next/link"
import { Award, Target, TrendingUp } from "lucide-react"

export default function About() {
  return (
    <div className="relative min-h-screen bg-[url('/images/background.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Hero Section */}
      <div className="relative z-10 pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            About <span className="text-amber-500">Teamify</span>
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            We're on a mission to transform how teams collaborate and achieve their goals together.
          </p>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="relative z-10 px-4 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
                <p className="text-gray-300 mb-4">
                  Teamify was founded in 2020 with a simple yet powerful vision: to create a platform that makes team
                  collaboration effortless and enjoyable.
                </p>
                <p className="text-gray-300 mb-4">
                  Our founders, having worked in various industries, experienced firsthand the challenges of
                  coordinating team efforts across different tools and platforms. They envisioned a unified solution
                  that would bring all aspects of teamwork into one seamless experience.
                </p>
                <p className="text-gray-300">
                  Today, Teamify serves thousands of teams worldwide, from small startups to large enterprises, all
                  united by the common goal of working better together.
                </p>
              </div>
              <div className="md:w-1/2">
                <div className="relative">
                  <div className="absolute -inset-1 bg-amber-500/30 rounded-lg blur-xl"></div>
                  <div className="relative bg-black/40 backdrop-blur-sm rounded-lg overflow-hidden border border-white/10">
                    <Image
                      src="/images/cloud.jpg"
                      alt="Team Collaboration"
                      width={500}
                      height={300}
                      className="w-full h-auto rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Values */}
      <div className="relative z-10 px-4 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Mission & Values</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              At Teamify, we're guided by a set of core principles that shape everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-amber-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Customer Focus</h3>
              <p className="text-gray-300">
                We put our customers at the center of everything we do. Your success is our success, and we're committed
                to providing solutions that truly meet your needs.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
                <TrendingUp className="h-7 w-7 text-amber-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Continuous Innovation</h3>
              <p className="text-gray-300">
                We never stop improving. Our team is constantly exploring new technologies and methodologies to enhance
                our platform and deliver more value to our users.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
                <Award className="h-7 w-7 text-amber-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Excellence</h3>
              <p className="text-gray-300">
                We strive for excellence in everything we do, from the quality of our code to the support we provide. We
                believe in doing things right, not just doing them.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="relative z-10 px-4 pb-24 bg-gradient-to-b from-transparent to-black/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Meet Our Team</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The passionate individuals behind Teamify who work tirelessly to make collaboration better for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 bg-amber-500/30 rounded-full blur-md"></div>
                <div className="relative rounded-full overflow-hidden border-2 border-amber-500">
                  <Image
                    src="/placeholder.svg?height=128&width=128"
                    alt="Team Member"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Alex Johnson</h3>
              <p className="text-amber-500 mb-4">CEO & Co-Founder</p>
              <p className="text-gray-300 text-sm">
                Visionary leader with 15+ years of experience in SaaS and team collaboration tools.
              </p>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 bg-amber-500/30 rounded-full blur-md"></div>
                <div className="relative rounded-full overflow-hidden border-2 border-amber-500">
                  <Image
                    src="/placeholder.svg?height=128&width=128"
                    alt="Team Member"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Sarah Chen</h3>
              <p className="text-amber-500 mb-4">CTO & Co-Founder</p>
              <p className="text-gray-300 text-sm">
                Tech innovator with a passion for creating intuitive and powerful software solutions.
              </p>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 bg-amber-500/30 rounded-full blur-md"></div>
                <div className="relative rounded-full overflow-hidden border-2 border-amber-500">
                  <Image
                    src="/placeholder.svg?height=128&width=128"
                    alt="Team Member"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Michael Rodriguez</h3>
              <p className="text-amber-500 mb-4">Head of Product</p>
              <p className="text-gray-300 text-sm">
                Product strategist focused on creating features that solve real-world collaboration challenges.
              </p>
            </div>

            {/* Team Member 4 */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 bg-amber-500/30 rounded-full blur-md"></div>
                <div className="relative rounded-full overflow-hidden border-2 border-amber-500">
                  <Image
                    src="/placeholder.svg?height=128&width=128"
                    alt="Team Member"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Emma Wilson</h3>
              <p className="text-amber-500 mb-4">Customer Success</p>
              <p className="text-gray-300 text-sm">
                Dedicated to ensuring our customers get the most value from the Teamify platform.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="relative z-10 px-4 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Journey</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From idea to industry leader, see how Teamify has evolved over the years.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-amber-500/30"></div>

            {/* Timeline Items */}
            <div className="relative z-10">
              {/* 2020 */}
              <div className="mb-16">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-amber-500 text-white font-bold py-2 px-6 rounded-full">2020</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 max-w-lg mx-auto">
                  <h3 className="text-xl font-bold text-white mb-2">Teamify Founded</h3>
                  <p className="text-gray-300">
                    Our journey began with a small team of passionate individuals determined to revolutionize team
                    collaboration.
                  </p>
                </div>
              </div>

              {/* 2021 */}
              <div className="mb-16">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-amber-500 text-white font-bold py-2 px-6 rounded-full">2021</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 max-w-lg mx-auto">
                  <h3 className="text-xl font-bold text-white mb-2">First Major Release</h3>
                  <p className="text-gray-300">
                    Launched our first comprehensive platform with core collaboration features, attracting our first
                    1,000 users.
                  </p>
                </div>
              </div>

              {/* 2022 */}
              <div className="mb-16">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-amber-500 text-white font-bold py-2 px-6 rounded-full">2022</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 max-w-lg mx-auto">
                  <h3 className="text-xl font-bold text-white mb-2">Series A Funding</h3>
                  <p className="text-gray-300">
                    Secured $5M in funding to accelerate growth and expand our team, reaching 10,000 active users.
                  </p>
                </div>
              </div>

              {/* 2023 */}
              <div className="mb-16">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-amber-500 text-white font-bold py-2 px-6 rounded-full">2023</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 max-w-lg mx-auto">
                  <h3 className="text-xl font-bold text-white mb-2">Enterprise Launch</h3>
                  <p className="text-gray-300">
                    Introduced our Enterprise tier with advanced security and customization features, welcoming our
                    first Fortune 500 clients.
                  </p>
                </div>
              </div>

              {/* 2024 */}
              <div>
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-amber-500 text-white font-bold py-2 px-6 rounded-full">2024</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 max-w-lg mx-auto">
                  <h3 className="text-xl font-bold text-white mb-2">Global Expansion</h3>
                  <p className="text-gray-300">
                    Expanded to serve teams in over 50 countries, with localization in 10 languages and 100,000+ active
                    users.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 px-4 pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Join Our Growing Team</h2>
          <p className="text-xl text-gray-300 mb-8">
            We're always looking for talented individuals who are passionate about creating amazing collaboration
            experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/careers"
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-md transition"
            >
              View Open Positions
            </Link>
            <Link
              href="/contact"
              className="bg-transparent hover:bg-white/10 border border-white text-white font-bold py-3 px-8 rounded-md transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

