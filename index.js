const { GoogleGenAI } = require("@google/genai"); // Use GoogleGenAI, not GoogleGenerativeAI
const { GoogleGenerativeAI } = require("@google/genai");
const app = express();
app.use(express.json());

const EMAIL = "palak2172.be23@chitkara.edu.in"; // Change this!

app.get('/health', (req, res) => {
    res.json({ is_success: true, official_email: EMAIL });
});

app.post('/bfhl', async (req, res) => {
    try {
        const key = Object.keys(req.body)[0];
        const input = req.body[key];
        let data = "Not Processed";

if (key === 'AI') {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash', // Use gemini-2.0-flash (newest)
        contents: [{ role: 'user', parts: [{ text: input + " Answer in one word." }] }]
    });
    data = response.text.trim();
}
         else {
            // Placeholder for other math logic
            data = "Logic placeholder for " + key;
        }

        res.json({ is_success: true, official_email: EMAIL, data });
    } catch (e) {
        res.status(500).json({ is_success: false, error: e.message });
    }
});

app.listen(process.env.PORT || 3000);
