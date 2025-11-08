import React, { useEffect, useState } from "react";
import Chatbot from "../components/Chatbot";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch course data from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch("");
        const data = await response.json();
        setCourses(data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 relative">
      {/* ✅ Header Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 text-indigo-400">
          Explore Our Courses
        </h1>
        <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-12">
          Master new technologies and boost your career through our curated SkillUp courses.
          Choose from frontend, backend, and AI/ML paths to build your dream career.
        </p>
      </section>

      {/* ✅ Filter Bar */}
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 mb-10">
        <input
          type="text"
          placeholder="Search for a course..."
          className="px-4 py-2 w-1/2 rounded-lg bg-gray-900 border border-gray-700 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select className="px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-gray-200">
          <option>All Categories</option>
          <option>Frontend</option>
          <option>Backend</option>
          <option>Machine Learning</option>
        </select>
      </div>

      {/* ✅ Course Cards Section */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 pb-20">
        {loading ? (
          <p className="text-gray-400 text-center col-span-full">Loading courses...</p>
        ) : courses.length > 0 ? (
          courses.map((course, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform border border-gray-800"
            >
              <h2 className="text-2xl font-semibold mb-3 text-indigo-300">{course.title}</h2>
              <p className="text-gray-400 mb-3">{course.description}</p>
              <p className="text-sm text-gray-500 mb-4">
                Duration: {course.duration || "4 weeks"}
              </p>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                Enroll Now
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-center col-span-full">No courses available right now.</p>
        )}
      </section>

      {/* ✅ Testimonials Section */}
      <section className="bg-gray-900 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-indigo-400 mb-6">What Our Learners Say</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-gray-800 p-6 rounded-xl shadow">
            <p className="italic text-gray-300">
              "SkillUp helped me land my first internship — the React course was top-notch!"
            </p>
            <h4 className="mt-4 font-semibold text-indigo-300">— Priya Sharma</h4>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow">
            <p className="italic text-gray-300">
              "The backend content was so easy to understand, and the projects were practical."
            </p>
            <h4 className="mt-4 font-semibold text-indigo-300">— Rajat Verma</h4>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow">
            <p className="italic text-gray-300">
              "Loved the chatbot support — it guided me instantly whenever I was stuck."
            </p>
            <h4 className="mt-4 font-semibold text-indigo-300">— Sneha Mehta</h4>
          </div>
        </div>
      </section>

      {/* ✅ Chatbot fixed at bottom-right */}
      <div className="fixed bottom-6 right-6 z-50">
        <Chatbot />
      </div>
    </div>
  );
};

export default Courses;
