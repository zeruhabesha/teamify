import Image from "next/image"
import Link from "next/link"
import { Users, BarChart3, Calendar, MessageSquare, FileText, Shield, Zap, Clock, CheckCircle } from "lucide-react"

export default function Features() {
  return (
    <div className="relative min-h-screen bg-[url('/images/background.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Hero Section */}
      <div className="relative z-10 pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Powerful <span className="text-amber-500">Features</span> for Your Team
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Discover how Teamify can transform your workflow with our comprehensive suite of collaboration tools
            designed for modern teams.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="relative z-10 px-4 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
            <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
              <Users className="h-7 w-7 text-amber-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Team Collaboration</h3>
            <p className="text-gray-300 mb-6">
              Work together seamlessly with your team members in real-time. Share files, assign tasks, and track
              progress all in one place.
            </p>
            <ul className="space-y-2">
              {["Real-time editing", "Task assignment", "Progress tracking"].map((item, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-amber-500 mr-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Feature 2 */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
            <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
              <BarChart3 className="h-7 w-7 text-amber-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Advanced Analytics</h3>
            <p className="text-gray-300 mb-6">
              Gain valuable insights into your team's performance with detailed analytics and customizable reports.
            </p>
            <ul className="space-y-2">
              {["Performance metrics", "Custom reports", "Data visualization"].map((item, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-amber-500 mr-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Feature 3 */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
            <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
              <Calendar className="h-7 w-7 text-amber-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Smart Scheduling</h3>
            <p className="text-gray-300 mb-6">
              Plan and organize your team's schedule with our intuitive calendar and automated reminders.
            </p>
            <ul className="space-y-2">
              {["Team calendar", "Automated reminders", "Meeting scheduling"].map((item, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-amber-500 mr-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Feature 4 */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
            <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
              <MessageSquare className="h-7 w-7 text-amber-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Integrated Messaging</h3>
            <p className="text-gray-300 mb-6">
              Communicate effectively with your team through our integrated messaging system with channels and direct
              messages.
            </p>
            <ul className="space-y-2">
              {["Team channels", "Direct messaging", "File sharing"].map((item, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-amber-500 mr-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Feature 5 */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
            <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
              <FileText className="h-7 w-7 text-amber-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Document Management</h3>
            <p className="text-gray-300 mb-6">
              Store, organize, and collaborate on documents with version control and secure access permissions.
            </p>
            <ul className="space-y-2">
              {["Version control", "Access permissions", "Document templates"].map((item, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-amber-500 mr-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Feature 6 */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
            <div className="h-14 w-14 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
              <Shield className="h-7 w-7 text-amber-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Enterprise Security</h3>
            <p className="text-gray-300 mb-6">
              Keep your data safe with enterprise-grade security features including encryption and two-factor
              authentication.
            </p>
            <ul className="space-y-2">
              {["End-to-end encryption", "Two-factor authentication", "Role-based access"].map((item, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-amber-500 mr-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Highlight Feature */}
      <div className="relative z-10 px-4 pb-24 bg-gradient-to-b from-transparent to-black/30">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-amber-500/20 to-amber-700/20 backdrop-blur-md rounded-xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Lightning Fast <span className="text-amber-500">Performance</span>
                </h2>
                <p className="text-gray-300 mb-6">
                  Experience unparalleled speed and reliability with our cloud-based platform. Teamify is built on
                  cutting-edge technology to ensure your team can work without interruptions.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <div className="mt-1">
                      <Zap className="h-5 w-5 text-amber-500 mr-3" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">99.9% Uptime Guarantee</h4>
                      <p className="text-gray-300">We ensure your team stays productive with minimal downtime.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1">
                      <Clock className="h-5 w-5 text-amber-500 mr-3" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Real-time Synchronization</h4>
                      <p className="text-gray-300">Changes sync instantly across all devices and team members.</p>
                    </div>
                  </li>
                </ul>
                <Link
                  href="/signup"
                  className="inline-flex items-center bg-amber-500 hover:bg-amber-600 text-white font-medium py-3 px-6 rounded-md transition"
                >
                  Try It Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 ml-2"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
              </div>
              <div className="md:w-1/2">
                <div className="relative">
                  <div className="absolute -inset-1 bg-amber-500/30 rounded-lg blur-xl"></div>
                  <div className="relative bg-black/40 backdrop-blur-sm rounded-lg overflow-hidden border border-white/10">
                    <Image
                      src="/images/cloud.jpg"
                      alt="Dashboard Preview"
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

      {/* CTA Section */}
      <div className="relative z-10 px-4 pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Team's Workflow?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of teams that use Teamify to collaborate more effectively and achieve their goals faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-md transition"
            >
              Get Started Free
            </Link>
            <Link
              href="/contact"
              className="bg-transparent hover:bg-white/10 border border-white text-white font-bold py-3 px-8 rounded-md transition"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

