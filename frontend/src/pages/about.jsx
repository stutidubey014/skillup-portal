import React from 'react';
import { FaLaptopCode, FaGraduationCap, FaUsers, FaChartLine, FaQuoteLeft } from 'react-icons/fa';
// import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import InfiniteMarquee from '../components/InfiniteMarquee';

const HighlightText = ({ text }) => (
  <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent font-extrabold">
    {text}
  </span>
);

const CTAButton = ({ active, linkto, children, className = "" }) => (
  <Link
    to={linkto}
    className={`flex items-center justify-center gap-2 rounded-full px-8 py-3 font-semibold transition-all duration-300 shadow-lg text-lg ${className} ${
      active
        ? "bg-gradient-to-r from-indigo-600 to-purple-700 text-white hover:shadow-xl hover:shadow-indigo-500/30 hover:scale-[1.03]"
        : "bg-gray-800 border border-gray-700 text-indigo-400 hover:bg-gray-700 hover:scale-[1.03] hover:text-indigo-300"
    }`}
  >
    {children}
  </Link>
);



const Footer = () => (
  <div className="w-full bg-gray-950 text-gray-500 text-center py-8 mt-10 border-t border-gray-800">
    <p className="text-sm">© 2025 SkillUp. All rights reserved. | Empowering the next generation of developers.</p>
  </div>
);

// const TeamCard = ({ name, role, icon: Icon }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 50 }}
//     whileInView={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
//     viewport={{ once: true, amount: 0.3 }}
//     className="p-8 bg-gray-900 rounded-xl border border-gray-700 shadow-xl transition hover:scale-105 hover:shadow-indigo-500/20"
//   >
//     <div className="w-20 h-20 mx-auto rounded-full bg-indigo-600 flex items-center justify-center mb-4 text-white text-3xl">
//       <Icon />
//     </div>
//     <h3 className="text-xl font-bold text-white">{name}</h3>
//     <p className="text-indigo-400 text-sm">{role}</p>
//   </motion.div>
// );

const StatsBlock = ({ number, title, icon: Icon }) => (
  <div className="text-center p-4">
    <Icon className="mx-auto text-5xl text-cyan-400 mb-3" />
    <p className="text-5xl font-extrabold text-white">{number}</p>
    <p className="text-lg text-gray-400 mt-1">{title}</p>
  </div>
);

const studentPlacedLogos = [
  { id: 1, name: "Google", color: "bg-blue-600", shadow: "shadow-blue-600/50", text: "G" },
  { id: 2, name: "Amazon", color: "bg-yellow-500", shadow: "shadow-yellow-500/50", text: "A" },
  { id: 3, name: "TCS", color: "bg-teal-600", shadow: "shadow-teal-600/50", text: "TCS" },
  { id: 4, name: "Wipro", color: "bg-green-600", shadow: "shadow-green-600/50", text: "W" },
  { id: 5, name: "Infosys", color: "bg-red-600", shadow: "shadow-red-600/50", text: "I" },
  { id: 6, name: "Microsoft", color: "bg-cyan-500", shadow: "shadow-cyan-500/50", text: "M" },
  { id: 7, name: "IBM", color: "bg-blue-800", shadow: "shadow-blue-800/50", text: "IBM" },
];

function About() {
  return (
    <div className="bg-gray-950 min-h-screen text-white font-sans">

      {/* Background accent for depth */}
      <div className="fixed top-0 left-0 w-full h-[600px] bg-indigo-900 opacity-10 blur-[150px] -z-10"></div>

      <main className="max-w-7xl mx-auto px-6 py-16">

        {/* Hero & Mission */}
        <section className="text-center mb-20">
          <p className="text-indigo-400 text-lg uppercase font-semibold mb-3 tracking-widest">Our Mission</p>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            <span className="text-gray-200">Transforming the</span> <HighlightText text="Tech Education" />
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-400">
            SkillUp is committed to making high-quality tech education accessible globally, connecting students with top mentors and real-world tools.
          </p>
        </section>

        {/* Core Stats */}
        <section className="py-16 bg-gray-900 rounded-3xl shadow-xl border border-indigo-700/30 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <StatsBlock number="10k+" title="Active Learners" icon={FaUsers} />
            <StatsBlock number="20+" title="Expert Instructors" icon={FaGraduationCap} />
            <StatsBlock number="250+" title="Projects Completed" icon={FaLaptopCode} />
            <StatsBlock number="100%" title="Success Rate" icon={FaChartLine} />
          </div>
        </section>

        {/* Student Logos */}
        <section className="py-16 mb-20 bg-gray-900 rounded-3xl shadow-xl border border-cyan-700/30">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-10">
            Our Students at <HighlightText text="Leading Tech Companies" />
          </h2>
          <InfiniteMarquee speed={40}>
            {studentPlacedLogos.map((logo) => (
              <div key={logo.id} className="inline-flex flex-shrink-0 mx-8 items-center justify-center w-24 h-24">
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl font-extrabold text-white transition-transform duration-300 hover:scale-110 shadow-xl ${logo.color} ${logo.shadow} border border-white/20`}
                >
                  {logo.text}
                </div>
              </div>
            ))}
          </InfiniteMarquee>
        </section>


        {/* Founder Quote */}
        <section className="mt-20 p-12 bg-indigo-900/20 rounded-3xl border border-indigo-500/50 shadow-2xl max-w-4xl mx-auto mb-20">
          <FaQuoteLeft className="text-indigo-400 text-4xl mb-6 mx-auto" />
          <p className="text-2xl italic text-gray-200 leading-relaxed text-center mb-4">
            "Learning by doing is the key. Our curriculum emphasizes practical applications from day one."
          </p>
          <p className="text-xl font-semibold text-indigo-300 text-center">— Elara Vance, Founder & CEO</p>
        </section>

        {/* FINAL CTA */}
        <section className="text-center pt-10 border-t border-gray-800 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Launch Your Career?</h2>
          <p className="text-gray-400 mb-8 text-lg">Browse our courses and start building your future today.</p>
          <CTAButton active={true} linkto="/courses">Explore Courses</CTAButton>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default About;
