import React from "react";
import Footer from "../components/Footer";
import ReviewSlider from "../components/ReviewSlider";
import ContactForm from "../components/ContactForm";
import ContactDetails from "../components/ContactDetails";
import { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";

// Highlight gradient text
const HighlightText = ({ text }) => (
  <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent font-extrabold">
    {text}
  </span>
);


const Contact = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen flex flex-col">
      <Toaster position="top-right" />

      {/* HERO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-br from-gray-900 to-gray-950 pt-28 pb-20 border-b border-gray-800 text-center"
      >
        <p className="text-indigo-400 uppercase tracking-widest font-semibold mb-3">
          Get in Touch
        </p>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-snug">
          We'd <HighlightText text="Love to Hear" /> From You
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Questions, feedback, or partnership inquiries? Drop us a message or find our contact details below.
        </p>
      </motion.section>

      {/* CONTACT DETAILS + FORM */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-11/12 max-w-maxContent mx-auto my-20 grid grid-cols-1 lg:grid-cols-2 gap-12"
      >
        {/* CONTACT DETAILS */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-lg shadow-indigo-900/20 hover:shadow-indigo-700/40 transition-all duration-300">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <ContactDetails />
          </motion.div>
        </div>

        {/* CONTACT FORM */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-10 shadow-lg shadow-cyan-900/20 hover:shadow-cyan-700/40 transition-all duration-300">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl font-bold mb-6"
          >
            Send Us a Message
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </motion.section>

      {/* TESTIMONIALS */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-11/12 max-w-maxContent mx-auto mb-20 text-center"
      >
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-extrabold mb-4"
        >
          <HighlightText text="Success Stories" /> from Our Learners
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-lg max-w-3xl mx-auto mb-12"
        >
          Discover the success stories of students who mastered new skills and achieved their career goals with SkillUp.
        </motion.p>
        <ReviewSlider />
      </motion.section>

      <Footer />
    </div>
  );
};

export default Contact;
