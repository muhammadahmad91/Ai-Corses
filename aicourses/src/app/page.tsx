import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import Link from "next/link"

export default function Home() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-16 bg-green-100">
        <h1 className="text-4xl font-bold mb-4">
        Welcome to Artificial Intelligence Acadmey.
        </h1>
        <p className="mb-6">
          Best place for your child's bright future
        </p>
        <Link
          href="/courses"
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          View Courses
        </Link>
      </section>

      {/* About Preview */}
      <section className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">About Us</h2>
        <p>We provide quality education with fun learning.</p>
        <Link href="/about" className="text-green-600 underline">
          Read More
        </Link>
      </section>

      {/* Teachers Preview */}
      <section className="p-10 bg-gray-100 text-center">
        <h2 className="text-2xl font-bold mb-4">Our Teachers</h2>
        <p>Qualified and caring teachers for your kids.</p>
        <Link href="/teachers" className="text-green-600 underline">
          View Teachers
        </Link>
      </section>

      {/* Courses Preview */}
      <section className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Courses</h2>
        <p>Fun and engaging courses for early learning.</p>
        <Link href="/courses" className="text-green-600 underline">
          Explore Courses
        </Link>
      </section>

      {/* Contact Preview */}
      <section className="p-10 bg-gray-100 text-center">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <p>Get in touch with us for admissions.</p>
        <Link href="/contact" className="text-green-600 underline">
          Contact Now
        </Link>
      </section>

      <Footer />
    </div>
  )
}