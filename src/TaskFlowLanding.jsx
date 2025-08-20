import { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

export default function TaskFlowLanding() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out",
      once: true,
      offset: 100,
    });
  }, []);

  const { scrollYProgress } = useScroll();
  const clock1Y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const clock2Y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const featureVariants = [
    {
      hidden: { opacity: 0, x: -30, y: -30 },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      },
    },
    {
      hidden: { opacity: 0, y: 30 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      },
    },
    {
      hidden: { opacity: 0, x: 30, y: -30 },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      },
    },
  ];

  return (
    <div className="bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="relative bg-white pt-24 pb-4 flex flex-col">
        {/* Logo top left */}
        <div className="absolute top-8 left-8">
          <span className="text-lg font-bold text-purple-900 tracking-widest">TASKFLOW</span>
        </div>

        {/* Centered block with left-aligned content */}
        <div className="w-full max-w-3xl px-8 mx-auto">
          <h1 className="text-4xl md:text-7xl font-extrabold text-gray-900 mb-8 leading-tight text-left">
            Life’s better<br />when it’s in flow.
          </h1>
          <button className="self-start bg-purple-600 text-white font-semibold px-8 py-3 rounded-lg text-lg hover:bg-purple-700 transition">
            Get Started
          </button>
        </div>

        {/* Clock Images with Scroll Animation */}
        <motion.img
          src="/clock2.jpg"
          alt="Clock 2"
          style={{ y: clock2Y }}
          className="hidden md:block absolute md:left-[-5%] md:top-[127%] md:w-[39rem] md:h-[39rem] object-contain rounded-full z-10"
        />
        <motion.img
          src="/clock1.jpg"
          alt="Clock 1"
          style={{ y: clock1Y }}
          className="absolute w-48 h-48 top-[66%] right-4 md:w-[33rem] md:h-[33rem] md:right-[0%] md:top-[21%] object-contain rounded-full z-10"
        />
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
        {[
          {
            icon: "🧠",
            title: "Smart Sorting",
            desc: "Automatically prioritize tasks based on urgency.",
          },
          {
            icon: "📱",
            title: "Cross-Device Sync",
            desc: "Access your tasks anywhere, anytime.",
          },
          {
            icon: "🔔",
            title: "Reminders",
            desc: "Never miss a deadline with timely alerts.",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={featureVariants[i]}
            className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-md transition"
          >
            <span className="text-4xl mb-4 block">{f.icon}</span>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Reviews Section */}
      <section className="py-16 px-6 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-10">What Users Say</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            "TaskFlow changed how I work. I’m more productive than ever! – Alex R.",
            "The reminders are a lifesaver. I never forget anything now. – Jamie T.",
            "Simple, beautiful, and effective. Highly recommend! – Priya S.",
          ].map((quote, i) => (
            <blockquote
              key={i}
              className="bg-white p-6 rounded-lg shadow text-gray-700 italic"
            >
              {quote}
            </blockquote>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-6 text-center max-w-6xl mx-auto">
        <h2 data-aos="fade-up" className="text-3xl font-bold mb-10">
          Choose Your Plan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Free",
              price: "$0",
              features: ["Basic task management", "1 device sync"],
            },
            {
              name: "Pro",
              price: "$5/month",
              features: ["Unlimited tasks", "Cross-device sync", "Reminders"],
            },
            {
              name: "Team",
              price: "$15/month",
              features: ["Team collaboration", "Shared boards", "Priority support"],
            },
          ].map((plan, i) => (
            <div
              key={i}
              data-aos="zoom-in"
              data-aos-delay={i * 200}
              className="flex flex-col justify-between bg-white p-6 rounded-2xl shadow-xl min-h-[400px] transition-transform hover:scale-105 hover:shadow-2xl"
            >
              <div>
                <h3 className="text-xl font-bold text-gray-800">{plan.name}</h3>
                <p className="text-2xl text-purple-600 mt-2">{plan.price}</p>
                <ul className="mt-4 space-y-2 text-gray-600">
                  {plan.features.map((f, idx) => (
                    <li key={idx}>{f}</li>
                  ))}
                </ul>
              </div>
              <button className="mt-6 bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition">
                Select
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-900 text-white py-10 px-6 text-center">
        <p className="mb-4">Contact us: support@taskflow.app</p>
        <div className="flex justify-center space-x-6 text-xl">
          {["twitter", "facebook", "instagram", "linkedin"].map((platform) => (
            <a key={platform} href="#" className="hover:opacity-80 transition">
              <img src={`/${platform}.png`} alt={platform} className="h-6 w-6" />
            </a>
          ))}
        </div>
        <p className="mt-6 text-sm text-gray-400">
          © 2025 TaskFlow. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
