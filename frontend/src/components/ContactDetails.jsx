import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const contactInfo = [
    {
        icon: FaPhone,
        title: "Call Us",
        detail: "7398862368",
        description: "Mon - Fri, 9am - 6pm EST"
    },
    {
        icon: FaEnvelope,
        title: "Email Us",
        detail: "support@skillup.com",
        description: "We'll respond within 24 hours."
    },
    {
        icon: FaMapMarkerAlt,
        title: "Visit Our Office",
        detail: "DIT Dehradun",
        description: "Headquarters for advanced learning."
    },
];

const ContactDetails = () => {
  return (
    <div className="flex flex-col gap-8">
        <h2 className="text-3xl font-bold text-white mb-2">Reach Out Directly</h2>
        <p className="text-gray-400 mb-4">
            We are here to support your journey. Choose the best way to connect with our team.
        </p>

        {contactInfo.map((info, index) => (
            <div 
                key={index} 
                className="flex gap-4 items-start p-4 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:bg-gray-800 transition-colors"
            >
                <info.icon className="text-2xl text-indigo-400 mt-1 flex-shrink-0" />
                <div>
                    <h3 className="text-xl font-semibold text-white">{info.title}</h3>
                    <p className="text-indigo-300 text-lg font-medium">{info.detail}</p>
                    <p className="text-sm text-gray-500">{info.description}</p>
                </div>
            </div>
        ))}
    </div>
  );
};

export default ContactDetails;
