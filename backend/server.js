require("dotenv").config()
const express = require("express")
const cors = require("cors")
const mongoose = require('mongoose')

const multer = require("multer")
const Anthropic = require('@anthropic-ai/sdk')


const app = express()
const router = express.Router()
const client = new Anthropic({ apiKey: process.env.CLAUDE_API_KEY })
const upload = multer({ storage: multer.memoryStorage() })
const PORT = process.env.PORT || 3000

app.use(cors({
    origin: "*",
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: false
}))

app.use(express.json())

// app.get("/", (req, res) => {
//     res.send("Welcome to Food Analyser Server")
// })

router.post("/analyse", upload.single('image'), async (req, res) => {

 if (!req.file) {
        return res.status(400).json({ success: false, error: "No image uploaded" })
    }

  // Convert the image buffer to base64 so Claude can read it
  const base64Image = req.file.buffer.toString("base64")
  const mimeType = req.file.mimetype // e.g. "image/jpeg", "image/png"

const prompt = `You are an expert agricultural scientist specialising in organic produce 
verification. Your job is to analyse food images for visual indicators 
that distinguish organically grown from non-organically grown produce.

Analyse the uploaded image and evaluate the following visual indicators:

ORGANIC indicators (score each 0-10):
- Shape irregularity: uneven, asymmetrical, naturally imperfect shapes
- Surface texture: rough skin, natural blemishes, minor scarring
- Color variation: uneven tones, natural gradients, dull or muted hues
- Size inconsistency: varied sizes within the same batch
- Pest marks: small holes, spots, or nibble marks from insects
- No wax coating: matte appearance, no artificial sheen

NON-ORGANIC indicators (score each 0-10):
- Shape uniformity: perfectly round, symmetrical, identical shapes
- Surface smoothness: waxy, polished, artificially shiny coating
- Color uniformity: overly bright, unnaturally consistent color
- Size consistency: all items identically sized
- Blemish-free surface: no marks, spots, or imperfections
- Chemical sheen: visible glossy or reflective coating

Based on your analysis, return ONLY a single valid JSON object. 
No text before it. No text after it. No markdown. No code blocks.

{
  "verdict": "ORGANIC" | "NON-ORGANIC" | "UNCERTAIN",
  "confidence": <integer between 0 and 100>,
  "foodItem": "<the specific food you see e.g. 'apple', 'tomatoes', 'spinach'>",
  "isFood": <true | false>,
  "organicScore": <integer 0-100, how strongly organic the visual cues are>,
  "nonOrganicScore": <integer 0-100, how strongly non-organic the visual cues are>,
  "indicators": [
    "<specific visual cue observed, e.g. 'irregular shape detected'>",
    "<specific visual cue observed>",
    "<specific visual cue observed>"
  ],
  "analysis": "<2-3 sentences explaining your reasoning using specific visual evidence from the image>",
  "recommendation": "<one practical sentence advising the user what to look for in person>"
}

RULES:
- If the image does not contain food, set isFood to false and verdict to UNCERTAIN
- Never guess — if visibility is poor, reflect that in a low confidence score
- indicators must contain exactly 3 items
- confidence must reflect genuine uncertainty, not always be high

Also check if the image contains any of these Kenyan/East African 
organic certification marks:
- Kilimohai Organic Mark (KOAN/KEBS approved)
- KEBS standardisation mark
- East African Organic Products Standard (EAOPS) label
- EU Organic leaf logo (for imported products)
- USDA Organic seal (for imported products)

If any certification mark is visible, report it in a "certificationMark" 
field in your JSON response.

`

try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 1024,
      messages: [{  role: 'user',
                    content: [
                        {
                            type: 'image',         // ← Tell Claude this is an image
                            source: {
                                type: 'base64',
                                media_type: mimeType, // ← e.g. "image/jpeg"
                                data: base64Image,    // ← the actual image bytes
                            }
                        },
                        {
                            type: 'text',
                            text: prompt              // ← your instructions
                        }
                    ] }]
    })

const raw = message.content[0].text
const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim()
const result = JSON.parse(cleaned)
console.log(result)
    res.json({ success: true, result })

  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
})

app.use('/', router)


//connect to mongodb
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅Connected to MongoDB'))
    .catch((err) => console.error('❌MongoDB connection error:', err))

const authMiddleware = require('./middleware/authMiddleware');
const protect = require("./middleware/authMiddleware")

    //Routes
    app.use('/signup', require('./routes/signup'))
    app.use('/login', require('./routes/login'))
    app.use('/userdata', protect, require('./routes/userdata'))

//Middleware for logging
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} ${req.status} - ${new Date().toISOString()}`)
    next()
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
