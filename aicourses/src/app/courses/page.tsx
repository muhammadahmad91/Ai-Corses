import Navbar from "@/components/Navbar"
import Footer from "../../components/Footer"

const courses = [
  {
    title: "Basic Learning",
    desc: "Introduction to alphabets and numbers",
    price: "Rs 2000"
  },
  {
    title: "Creative Skills",
    desc: "Drawing, painting and fun activities",
    price: "Rs 2500"
  },
  {
    title: "Advanced Learning",
    desc: "Reading, writing and problem solving",
    price: "Rs 3000"
  }
]

export default function Courses() {
  return (
    <div>
      <Navbar />

      <section className="p-10 text-center">
        <h1 className="text-3xl font-bold mb-8">Our Courses</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {courses.map((c, i) => (
            <div key={i} className="bg-white shadow-lg rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-2">{c.title}</h2>
              <p className="text-gray-500 mb-4">{c.desc}</p>
              <p className="font-bold mb-4">{c.price}</p>

              <button className="bg-green-600 text-white px-4 py-2 rounded">
                Enroll Now
              </button>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}