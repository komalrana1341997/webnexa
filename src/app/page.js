"use client"
import Image from "next/image";
import Navbar from "../../components/Navbar";
import { motion } from "framer-motion";
import { sendEmail } from "./actions/sendEmail";
import { useState, useRef } from "react";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Home() {
  const [status, setStatus] = useState("");
  const formRef = useRef()
  const [plan, setPlan] = useState("");

  async function handleSubmit(formData) {
    setStatus("sending");

    const res = await sendEmail(formData);

    if (res.success) {
      setStatus("success");
      formRef.current?.reset();
      setTimeout(() => {
        setStatus("");
      }, 3000);
    } else {
      setStatus("error");
    }
  }

  return (
    <main className="bg-black text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="min-h-screen flex mt-5 items-center justify-center px-6 md:px-16 relative overflow-hidden">

        {/* Gradient Background Blur */}
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-600 opacity-30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-600 opacity-30 rounded-full blur-3xl"></div>

        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center z-10">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              We build websites that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                grow your business
              </span>
            </h1>

            <p className="mt-6 text-gray-300 text-lg">
              Modern, high-converting websites designed to turn visitors into customers.
              Fast, responsive, and built for real results.
            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex gap-4">
              <button className="px-6 cursor-pointer py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl font-semibold hover:scale-105 transition">
                <a href="#contact">Get Your Website</a>
              </button>

              <button className="px-6 py-3 cursor-pointer border border-gray-600 rounded-xl hover:bg-gray-800 transition">
                <a href="#work">View Work</a>
              </button>
            </div>
          </div>

          {/* RIGHT SIDE (IMAGE / MOCKUP) */}
          <div className="relative">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-[2px] rounded-2xl">
              <div className="bg-black rounded-2xl p-4">
                <img
                  src="https://images.unsplash.com/photo-1559028012-481c04fa702d"
                  alt="dashboard"
                  className="rounded-xl"
                />
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-gray-900 p-4 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg border border-gray-700">
              <p className="text-sm text-gray-300">⚡ React • Next.js • Tailwind</p>
              <p className="text-xs text-gray-400">Full Stack Developer</p>
            </div>
          </div>

        </div>
      </section>

      <section
        id="work"
        className="py-24 px-6 md:px-16 bg-black text-white relative overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] bg-purple-600 opacity-20 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto">

          {/* HEADER */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                Work
              </span>
            </h2>

            <p className="text-gray-400 mt-4 max-w-xl">
              A selection of projects that showcase our design and development expertise.
            </p>
          </div>

          {/* GRID */}
          <div className="grid md:grid-cols-2 gap-10">

            {/* CARD 1 */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="group relative rounded-2xl overflow-hidden border border-white/10 cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1559028012-481c04fa702d"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition"></div>

              <div className="absolute bottom-0 p-6 translate-y-10 group-hover:translate-y-0 transition">
                <h3 className="text-xl font-semibold">SaaS Dashboard</h3>
                <p className="text-sm text-gray-300 mt-2">
                  Modern analytics dashboard with real-time data.
                </p>
              </div>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="group relative rounded-2xl overflow-hidden border border-white/10 cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition"></div>

              <div className="absolute bottom-0 p-6 translate-y-10 group-hover:translate-y-0 transition">
                <h3 className="text-xl font-semibold">E-commerce Platform</h3>
                <p className="text-sm text-gray-300 mt-2">
                  High-converting online store with seamless UX.
                </p>
              </div>
            </motion.div>

            {/* CARD 3 */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="group relative rounded-2xl overflow-hidden border border-white/10 cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition"></div>

              <div className="absolute bottom-0 p-6 translate-y-10 group-hover:translate-y-0 transition">
                <h3 className="text-xl font-semibold">Startup Landing Page</h3>
                <p className="text-sm text-gray-300 mt-2">
                  Clean and modern landing page for startups.
                </p>
              </div>
            </motion.div>

            {/* CARD 4 */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="group relative rounded-2xl overflow-hidden border border-white/10 cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition"></div>

              <div className="absolute bottom-0 p-6 translate-y-10 group-hover:translate-y-0 transition">
                <h3 className="text-xl font-semibold">Finance App</h3>
                <p className="text-sm text-gray-300 mt-2">
                  Smart financial tracking app with insights.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <section
        id="services"
        className="py-28 px-6 md:px-16 bg-black text-white relative overflow-hidden"
      >
        {/* BACKGROUND GLOW */}
        <div className="absolute top-[-120px] right-[-120px] w-[300px] h-[300px] bg-purple-600 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-120px] left-[-120px] w-[300px] h-[300px] bg-blue-600 opacity-20 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto">

          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                Services
              </span>
            </h2>

            <p className="text-gray-400 mt-4 max-w-xl">
              We craft high-end digital products with performance, design, and user experience in mind.
            </p>
          </motion.div>

          {/* GRID */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >

            {/* CARD */}
            {[
              {
                icon: "🚀",
                title: "Web Development",
                desc: "Modern, scalable websites built with Next.js and cutting-edge tech.",
              },
              {
                icon: "🎨",
                title: "UI/UX Design",
                desc: "Beautiful, conversion-focused designs that users actually enjoy.",
              },
              {
                icon: "⚡",
                title: "Performance Optimization",
                desc: "Speed optimization that boosts user experience and SEO rankings.",
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                variants={item}
                whileHover={{ y: -5 }}
                className="relative group rounded-2xl p-[1px] bg-gradient-to-r from-purple-500/20 to-blue-500/20 hover:from-purple-500/50 hover:to-blue-500/50 transition"
              >
                {/* INNER CARD */}
                <div className="p-8 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 group-hover:border-white/20 transition">

                  {/* ICON */}
                  <div className="text-3xl mb-4 group-hover:scale-125 transition duration-300">
                    {service.icon}
                  </div>

                  {/* TITLE */}
                  <h3 className="text-xl font-semibold mb-2">
                    {service.title}
                  </h3>

                  {/* DESC */}
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {service.desc}
                  </p>

                  {/* GLOW EFFECT */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none blur-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10"></div>
                </div>
              </motion.div>
            ))}

          </motion.div>
        </div>
      </section>

      <section id="pricing" className="py-24 px-6 md:px-16">
        <h2 className="text-3xl font-bold text-center mb-12">Pricing</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* BASIC */}
          <div className="p-8 border border-white/10 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4">Starter</h3>
            <p className="text-3xl font-bold mb-6">$99</p>
            <ul className="text-gray-400 space-y-2 mb-6">
              <li>1 Page Website</li>
              <li>Responsive Design</li>
              <li>Basic SEO</li>
            </ul>

            <button
              onClick={() => {
                setPlan("Starter");
                document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
              }}
              className="block w-full text-center py-3 rounded-lg cursor-pointer
             bg-gradient-to-r from-purple-500 to-blue-500 
             transition-all duration-300 ease-in-out
             hover:scale-105 hover:shadow-lg hover:from-purple-600 hover:to-blue-600"
            >
              Choose Plan
            </button>

          </div>

          {/* POPULAR */}
          <div className="p-8 border border-purple-500 rounded-2xl scale-105">
            <h3 className="text-xl font-semibold mb-4">Pro</h3>
            <p className="text-3xl font-bold mb-6">$199</p>
            <ul className="text-gray-400 space-y-2 mb-6">
              <li>Multi Page Website</li>
              <li>Animations</li>
              <li>Contact Form</li>
            </ul>

            <button
              onClick={() => {
                setPlan("Pro");
                document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
              }}
              className="block w-full text-center py-3 rounded-lg cursor-pointer
             bg-gradient-to-r from-purple-500 to-blue-500 
             transition-all duration-300 ease-in-out
             hover:scale-105 hover:shadow-lg hover:from-purple-600 hover:to-blue-600"
            >
              Choose Plan
            </button>

          </div>

          {/* ADVANCED */}
          <div className="p-8 border border-white/10 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4">Advanced</h3>
            <p className="text-3xl font-bold mb-6">$299</p>
            <ul className="text-gray-400 space-y-2 mb-6">
              <li>Full Website + Backend</li>
              <li>Custom Features</li>
              <li>Priority Support</li>
            </ul>

            <button
              onClick={() => {
                setPlan("Advanced");
                document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
              }}
              className="block w-full text-center py-3 rounded-lg cursor-pointer
             bg-gradient-to-r from-purple-500 to-blue-500 
             transition-all duration-300 ease-in-out
             hover:scale-105 hover:shadow-lg hover:from-purple-600 hover:to-blue-600"
            >
              Choose Plan
            </button>

          </div>

        </div>
      </section>

      <section
        id="contact"
        className="py-28 px-6 md:px-16 bg-black text-white relative overflow-hidden"
      >
        {/* BACKGROUND GLOW */}
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-600 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-600 opacity-20 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <motion.div

            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Let’s Build Something{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                Amazing
              </span>
            </h2>

            <p className="text-gray-400 mt-6 max-w-md">
              Have a project in mind? Let’s collaborate and create something impactful together.
            </p>

            <div className="mt-8 space-y-4 text-gray-300">
              <p>📧 contact:komalrana2019@gmail.com</p>
              <p>🌍 Available worldwide</p>
            </div>
          </motion.div>

          <motion.form
            ref={formRef}
            action={handleSubmit}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-6"
          >

            <input type="hidden" name="plan" value={plan} />

            {/* NAME */}
            <input
              name="name"
              type="text"
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-purple-500 outline-none transition"
            />

            {/* EMAIL */}
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-purple-500 outline-none transition"
            />

            {/* PLAN */}
            <input
              name="plan"
              type="text"
              placeholder="Your plan"
              required
              value={plan} // ✅ THIS IS THE MAGIC
              onChange={(e) => setPlan(e.target.value)} // optional (allows manual edit)
              className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-purple-500 outline-none transition"
            />
            {/* MESSAGE */}
            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              required
              className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-purple-500 outline-none transition"
            ></textarea>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full cursor-pointer py-3 hover:shadow-xl hover:shadow-purple-500/20 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 font-medium hover:scale-105 transition"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {/* STATUS MESSAGES */}
            {status === "success" && (
              <div className="space-y-4">

                <p className="text-green-400 text-sm">
                  ✅ Message sent successfully! I’ll contact you soon.
                </p>

                <a
                  href={`https://wa.me/9971674672?text=Hi Komal, I just submitted a request on your website for the ${plan} plan`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:scale-105 transition"
                >
                  💬 Chat on WhatsApp
                </a>

              </div>
            )}
            {status === "error" && (
              <p className="text-red-400 text-sm">❌ Failed to send message</p>
            )}
          </motion.form>
        </div>
      </section>
    </main>
  );
}
