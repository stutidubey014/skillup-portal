import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phoneNo: "",
    countrycode: "+91",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/reach/contact",
        formData
      );

      if (res.data.success) {
        toast.success(res.data.message || "Message sent successfully!");
        setFormData({
          firstname: "",
          lastname: "",
          email: "",
          phoneNo: "",
          countrycode: "+91",
          message: "",
        });
      } else {
        toast.error(res.data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      toast.error("Unable to send message. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
      <div className="flex gap-4">
        <input
          type="text"
          name="firstname"
          placeholder="First Name"
          value={formData.firstname}
          onChange={handleChange}
          className="w-1/2 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
          required
        />
        <input
          type="text"
          name="lastname"
          placeholder="Last Name"
          value={formData.lastname}
          onChange={handleChange}
          className="w-1/2 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
          required
        />
      </div>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
        required
      />
      <div className="flex gap-4">
        <input
          type="text"
          name="countrycode"
          value={formData.countrycode}
          onChange={handleChange}
          className="w-1/4 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
          required
        />
        <input
          type="text"
          name="phoneNo"
          placeholder="Phone Number"
          value={formData.phoneNo}
          onChange={handleChange}
          className="w-3/4 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
        />
      </div>
      <textarea
        name="message"
        rows={5}
        placeholder="Your Message"
        value={formData.message}
        onChange={handleChange}
        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white resize-none"
        required
      />
      <button
        type="submit"
        className="mt-4 p-3 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white rounded-lg font-bold hover:opacity-90 transition"
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
