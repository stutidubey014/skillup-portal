import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaLaptopCode } from "react-icons/fa";
import { motion } from "framer-motion";
// Ensure this path is correct in your project
import Banner from "../assets/Images/banner.mp4"; 

// ======================= REFINED HELPER COMPONENTS =======================

// HighlightText: Use a vibrant, modern gradient
const HighlightText = ({ text }) => (
  <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent font-extrabold">
    {text}
  </span>
);

// CTAButton: Sleek, premium button design
const CTAButton = ({ active, linkto, children, className = "" }) => (
  <Link
    to={linkto}
    className={`flex items-center justify-center gap-2 rounded-full px-8 py-3 font-semibold transition-all duration-300 shadow-lg text-lg ${className} ${
      active
        ? "bg-gradient-to-r from-indigo-600 to-purple-700 text-white hover:shadow-xl hover:shadow-indigo-500/30 hover:scale-[1.03]"
        : "bg-gray-800 border border-gray-700 text-indigo-400 hover:bg-gray-700 hover:scale-[1.03] hover:text-indigo-300 shadow-inner"
    }`}
  >
    {children}
  </Link>
);

// FeatureBlock: Used for the 'Timeline' and 'Learning Language' sections, giving them a modern card style
const FeatureBlock = ({ icon: Icon, title, description, reverse = false }) => (
  <motion.div
    initial={{ opacity: 0, [reverse ? 'x' : 'y']: 50 }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: true, amount: 0.4 }}
    className={`p-10 rounded-2xl shadow-2xl ${
        reverse ? 'bg-white text-black border border-gray-200' : 'bg-gray-800 text-white border border-indigo-500/30'
    }`}
  >
    <div className={`text-4xl mb-4 ${reverse ? 'text-indigo-600' : 'text-cyan-400'}`}>
      <Icon />
    </div>
    <h3 className="text-2xl font-bold mb-3">{title}</h3>
    <p className={`text-lg ${reverse ? 'text-gray-700' : 'text-gray-400'}`}>{description}</p>
  </motion.div>
);


// CodeBlocks: Integrated CTA for better section flow
const CodeBlocks = ({ heading, subheading, cta1, cta2, reverse }) => (
  <motion.div
    initial={{ opacity: 0, x: reverse ? 50 : -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true, amount: 0.2 }}
    className={`flex flex-col lg:flex-row ${
      reverse ? "lg:flex-row-reverse" : ""
    } items-center justify-between gap-12 w-full my-20`}
  >
    {/* Text Content */}
    <div className="lg:w-1/2 space-y-6">
      <h2 className="text-4xl font-bold leading-snug text-white">{heading}</h2>
      <p className="text-gray-400 text-lg">{subheading}</p>
      <div className="flex gap-4 mt-8">
        <CTAButton active={cta1.active} linkto={cta1.linkto}>
          {cta1.text} <FaArrowRight />
        </CTAButton>
        <CTAButton active={cta2.active} linkto={cta2.linkto}>
          {cta2.text}
        </CTAButton>
      </div>
    </div>
    
    {/* Code Section (Simulated syntax highlighting) */}
    <div className="lg:w-1/2 relative bg-gray-900 p-8 rounded-xl font-mono text-sm shadow-[0_0_60px_-15px_rgba(79,70,229,0.3)] border border-gray-700 transition-all duration-300">
      <div className="text-gray-400 space-y-1">
        <div className="text-indigo-400">{'const'} <span className="text-cyan-400">{'user'}</span> <span className="text-white">{'='}</span> <span className="text-yellow-400">{'getLoggedInUser'}</span><span className="text-white">{'();'}</span></div>
        <div className="text-gray-500">{'// Check user permissions'}</div>
        <div className="text-pink-400">{'if'} <span className="text-white">{'('}</span><span className="text-cyan-400">{'user'}</span>.<span className="text-white">{'canAccess'}</span><span className="text-white">{'('}</span><span className="text-green-400">'Course_101'</span><span className="text-white">{'))'}</span> <span className="text-white">{'{'}</span></div>
        <div className="ml-4 text-yellow-400">{'return'} <span className="text-white">{'startLearning'}</span><span className="text-white">{'();'}</span></div>
        <div className="text-white">{'}'}</div>
        <div className="text-pink-400">{'else'} <span className="text-white">{'{'}</span></div>
        <div className="ml-4 text-yellow-400">{'throw'} <span className="text-green-400">{'new'}</span> <span className="text-white">{'Error'}</span><span className="text-white">{'('}</span><span className="text-red-400">'Access Denied'</span><span className="text-white">{');'}</span></div>
        <div className="text-white">{'}'}</div>
      </div>
    </div>
  </motion.div>
);

const ReviewSlider = () => (
  <div className="w-full text-center py-10 bg-gray-900 text-white rounded-xl shadow-2xl border border-indigo-700/30">
    <h2 className="text-3xl font-bold mb-6 text-indigo-400">What Our Learners Say</h2>
    <div className="flex justify-center gap-8 flex-wrap">
      <p className="p-4 bg-gray-800 rounded-lg shadow-inner border border-gray-700">
        ⭐⭐⭐⭐⭐ "The best curriculum for career switchers. Truly professional."
      </p>
      <p className="p-4 bg-gray-800 rounded-lg shadow-inner border border-gray-700">
        ⭐⭐⭐⭐⭐ "Interactive editor saved me hours of setup time. Seamless experience!"
      </p>
    </div>
  </div>
);

const Footer = () => (
  <div className="w-full bg-gray-950 text-gray-500 text-center py-8 mt-10 border-t border-gray-800">
    <p className="text-sm">
      © 2025 SkillUp. All rights reserved. | Empowering the next generation of developers.
    </p>
  </div>
);

// ======================= MAIN HOME COMPONENT =======================

function Home() {
  return (
    <div className="bg-gray-950 min-h-screen">
      {/* Subtle Fixed Background Accent */}
      <div className="fixed top-0 left-0 w-full h-[500px] bg-indigo-900 opacity-[0.03] blur-[150px] -z-10"></div>


      {/* ====================== 1. HERO SECTION ====================== */}
      <section className="relative w-full max-w-7xl mx-auto px-4 pt-20 pb-16 text-white text-center flex flex-col items-center">
        
        {/* Animated Pill Button */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <Link to="/courses">
            <div className="group mx-auto w-fit rounded-full bg-gray-800 border border-indigo-700 p-1 font-medium text-gray-300 shadow-lg transition hover:scale-[0.98]">
              <div className="flex items-center gap-2 rounded-full px-8 py-2 group-hover:bg-gray-900 transition-colors">
                <p>Launch your tech career today</p>
                <FaArrowRight className="text-indigo-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Hero Headline */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1 className="text-6xl lg:text-7xl font-extrabold leading-tight tracking-tighter">
            Master In-Demand {" "}
            <HighlightText text="Coding Skills" />
          </h1>
          <p className="mt-6 text-gray-400 text-xl max-w-3xl mx-auto">
            The professional platform for mastering modern software development with 
            expert-led courses and projects.
          </p>
        </motion.div>

        {/* Video Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.1 }}
          className="relative w-full lg:w-[90%] mt-20 rounded-3xl overflow-hidden shadow-[0_0_80px_-15px_rgba(79,70,229,0.3)] border border-indigo-700/50"
        >
          <video
            className="w-full h-full object-cover aspect-video"
            muted
            loop
            autoPlay
            playsInline
          >
            <source src={Banner} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gray-950/20 mix-blend-multiply"></div>
        </motion.div>
      </section>

      {/* ====================== 2. CODE & INTERACTION SECTIONS ====================== */}
      <section className="w-11/12 max-w-7xl mx-auto pt-10">
        <CodeBlocks
          heading={
            <>
              Unlock your full <HighlightText text="coding potential" /> with us.
            </>
          }
          subheading="Our world-class courses are designed by industry leaders, focusing on applied knowledge and job-ready skills to accelerate your career."
          cta1={{ active: true, linkto: "/courses", text: "Explore Curriculums" }}
          cta2={{ active: false, linkto: "/about", text: "Read Our Mission" }}
        />

        <CodeBlocks
          reverse
          heading={
            <>
              Start <HighlightText text="building in seconds" />
            </>
          }
          subheading="No complex setup. Our cloud-based coding environments let you write, run, and test production-ready code instantly from any browser."
          cta1={{ active: true, linkto: "/sandbox", text: "Try Live Demo" }}
          cta2={{ active: false, linkto: "/enroll", text: "Enroll Today" }}
        />
      </section>

      {/* ====================== 3. VALUE PROPOSITION & TIMELINE ====================== */}
      <section className="bg-gray-900 py-20 mt-10 border-t border-gray-800">
        <div className="w-11/12 max-w-7xl mx-auto flex flex-col gap-12">
          
          <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
            <div className="text-4xl font-semibold lg:w-[45%] text-white">
              <span className="text-gray-400">Acquire the expertise needed for a</span>{" "}
              <HighlightText text="high-demand career." />
            </div>
            <div className="flex flex-col items-start gap-6 lg:w-[40%]">
              <p className="text-lg text-gray-400">
                The modern tech landscape values validated skills and project portfolios. We provide both.
              </p>
              <CTAButton active={true} linkto="/career-path">
                View Career Paths
              </CTAButton>
            </div>
          </div>

          {/* Timeline Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            <FeatureBlock
              icon={FaCheckCircle}
              title="Verified Certification"
              description="Earn certificates recognized by top tech employers, providing concrete proof of your skills and expertise."
            />
            <FeatureBlock
              icon={FaLaptopCode}
              title="Real-World Projects"
              description="Build a robust portfolio by completing large-scale, industry-relevant projects guided by senior developers."
            />
          </div>

        </div>
      </section>

      {/* ====================== 4. INSTRUCTORS & REVIEWS ====================== */}
      <section className="w-11/12 max-w-7xl mx-auto my-20 flex flex-col gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white p-12 rounded-2xl shadow-2xl border border-gray-700 text-center"
        >
          <h2 className="text-4xl font-bold mb-4">
            Guidance from <HighlightText text="Industry Veterans" />
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Our global faculty is composed of software architects and lead engineers from top companies who know exactly what the industry needs.
          </p>
        </motion.div>

        <ReviewSlider />
      </section>

      <Footer />
    </div>
  );
}

export default Home;