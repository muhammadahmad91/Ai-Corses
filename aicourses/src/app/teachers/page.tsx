import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const teachers = [
  {
    name: "Ali Khan",
    subject: "Mathematics",
    image: "/teacher1.jfif"
  },
  {
    name: "Sara Ahmed",
    subject: "English",
    image: "/teacher2.jfif"
  },
  {
    name: "Usman Tariq",
    subject: "Science",
    image: "/teacher3.jfif"
  }
]

export default function Teachers() {
  return (
    <div>
      <Navbar />

      <section className="p-10 text-center">
        <h1 className="text-3xl font-bold mb-10">Our Teachers</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {teachers.map((t, i) => (
            <div
              key={i}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition"
            >
              {/* LOCAL IMAGE */}
              <img
                src={t.image}
                alt={t.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-4">
                <h2 className="text-xl font-semibold">{t.name}</h2>
                <p className="text-gray-500">{t.subject}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}