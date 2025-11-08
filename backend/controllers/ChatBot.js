const { GoogleGenerativeAI } = require("@google/generative-ai");

// 🔐 Make sure your GOOGLE_GENAI_API_KEY is in your .env file
exports.handleChat = async (req, res) => {
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENAI_API_KEY);



  try {
    // Initialize the model
    const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });

      const userMessage = req.body.message;
     //console.log("Received message from frontend:", userMessage);
    //  const models = await genAI.listModels();
    // console.log("Available Gemini models:", models);


    // Generate response
    const result = await model.generateContent(userMessage);
    const response = result.response.text().trim();

    //console.log("Gemini Response:", response);

    // Send response back to frontend
    res.json({ reply: response });
  } catch (err) {
    console.error("❌ Gemini error:", err.message);
    res.status(500).json({ error: "Error communicating with Gemini API" });
  }
};


