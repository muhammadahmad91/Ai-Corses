import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export default function About() {
  return (
    <div>
      <Navbar />
      <div className="p-10 text-center">
        <h1 className="text-3xl font-bold">About Us</h1>
        <p>🧠 About Our AI Academy

Welcome to our AI Academy, a modern learning platform designed to equip students with the most in-demand skills of the digital era. We focus on practical, career-oriented education that helps learners build real-world projects and become job-ready in today’s fast-growing tech industry.

Our academy offers a structured learning path across multiple domains including Artificial Intelligence, Web Development, Programming Fundamentals, and Creative Digital Skills. Each course is carefully designed to combine theory with hands-on practice, ensuring students not only learn concepts but also apply them in real projects.

We believe in learning by doing, so our courses include project-based assignments, live coding examples, and step-by-step guidance to help students build confidence and mastery.

Whether you are a beginner starting your journey or someone looking to upgrade your skills, our AI Academy provides the right environment to grow, learn, and succeed in the tech world..</p>
      </div>
      <Footer />
    </div>
  )
}