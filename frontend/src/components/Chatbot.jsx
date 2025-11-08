import React, { useState } from "react";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);

  const toggleChatbox = () => {
    setIsOpen(!isOpen);
  };

  const sendMessage = async () => {
    if (!input.trim() || isSending) return;

    const userText = input.trim();
    setMessages((prev) => [...prev, { sender: "You", text: userText }]);
    setInput("");
    setIsSending(true);
    setMessages((prev) => [
      ...prev,
      { sender: "SkillUp AI", text: "typing..." },
    ]);

    try {
      const res = await fetch("http://localhost:4000/api/v1/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      });

      if (!res.ok) throw new Error(`Server returned ${res.status}`);

      const data = await res.json();

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          sender: "SkillUp AI",
          text: data.reply,
        };
        return updated;
      });
    } catch (error) {
      console.error("Frontend fetch error:", error.message);
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          sender: "SkillUp AI",
          text: "⚠️ Error: Could not connect to SkillUp backend.",
        };
        return updated;
      });
    }

    setIsSending(false);
  };

  return (
    <>
      {/* 💬 Floating Chat Icon */}
      <button
        onClick={toggleChatbox}
        className="fixed bottom-6 right-6 z-50 bg-indigo-600 hover:bg-indigo-700 text-white text-2xl p-4 rounded-full shadow-lg transition-transform duration-200 hover:scale-110"
        title="Chat with SkillUp AI"
      >
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
  <div className="fixed bottom-24 right-6 w-80 sm:w-96 h-[620px] bg-gray-900 text-gray-100 rounded-2xl shadow-2xl border border-gray-700 flex flex-col overflow-hidden animate-fadeIn z-50">
    {/* Header */}
    <div className="bg-indigo-700 flex justify-between items-center px-4 py-3 text-lg font-semibold text-white">
      SkillUp AI
      <button
        onClick={toggleChatbox}
        className="text-gray-200 hover:text-white transition"
      >
        ❌
      </button>
    </div>

    {/* Messages */}
    <div
      className="flex-1 p-4 overflow-y-auto space-y-3 text-sm scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800"
    >
      {messages.length === 0 ? (
        <p className="text-gray-400 text-center mt-6">
          👋 Hi! I’m SkillUp AI. How can I help you today?
        </p>
      ) : (
        messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.sender === "You" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[75%] px-3 py-2 rounded-2xl ${
                msg.sender === "You"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-800 text-gray-200"
              }`}
            >
              <p className="text-xs opacity-80 mb-1">{msg.sender}</p>
              <p>{msg.text}</p>
            </div>
          </div>
        ))
      )}
    </div>

    {/* Input Area */}
    <div className="flex items-center border-t border-gray-700 p-3 bg-gray-950">
      <input
        type="text"
        placeholder="Type your message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        className="flex-1 bg-gray-800 text-gray-100 px-3 py-2 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600 placeholder-gray-400"
      />
      <button
        onClick={sendMessage}
        disabled={isSending}
        className={`ml-3 px-4 py-2 rounded-xl text-white font-semibold transition-all duration-200 ${
          isSending
            ? "bg-gray-600 cursor-not-allowed"
            : "bg-indigo-600 hover:bg-indigo-700"
        }`}
      >
        {isSending ? "..." : "Send"}
      </button>
    </div>
  </div>
)}

    </>
  );
};

export default Chatbot;
