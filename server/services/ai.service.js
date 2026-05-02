const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL || 'gemini-2.5-flash-lite';
const ai = GEMINI_API_KEY ? new GoogleGenAI({ apiKey: GEMINI_API_KEY }) : null;

const SYSTEM_PROMPT = `You are StudySync AI, a study assistant for engineering and CS students.
Be concise, clear, motivating, and structured.
When asked for JSON, return only valid JSON without markdown fences.`;

const stripJsonMarkdown = (text = '') => {
  const trimmed = String(text).trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return (fenced ? fenced[1] : trimmed).trim();
};

const parseJson = (text, fallback) => {
  try {
    return JSON.parse(stripJsonMarkdown(text));
  } catch (error) {
    console.error('AI JSON parse error:', error.message);
    return fallback;
  }
};

const fallbackForPrompt = (prompt) => {
  if (prompt.includes('MCQ questions')) {
    return JSON.stringify([
      {
        question: 'What is a fallback?',
        options: ['An error', 'A backup plan', 'A database', 'A server'],
        correctAnswer: 1,
        explanation: 'A fallback is a backup plan used when the primary system fails.',
      },
      {
        question: 'Why use try-catch?',
        options: ['To speed up code', 'To handle errors gracefully', 'To define variables', 'To loop through arrays'],
        correctAnswer: 1,
        explanation: 'try-catch is used for error handling.',
      },
    ]);
  }
  if (prompt.includes('7-day study plan')) {
    return JSON.stringify({
      days: [{ day: 'Monday', date: 'Day 1', sessions: [{ subject: 'General', topic: 'Basics', duration: 60, type: 'study' }] }],
    });
  }
  if (prompt.includes('Evaluate this note')) {
    return JSON.stringify({
      qualityScore: 85,
      summary: 'This is a local fallback summary because the AI provider is unavailable.',
      keyPoints: ['Review the main concept', 'Add examples', 'Practice with questions'],
    });
  }
  return 'AI provider is unavailable. Check GEMINI_API_KEY, model access, and network connectivity.';
};

const getResponseText = (response) => {
  if (typeof response?.text === 'function') return response.text();
  if (typeof response?.text === 'string') return response.text;
  return '';
};

const generateWithModel = async (model, prompt) => {
  const response = await ai.models.generateContent({
    model,
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    config: {
      temperature: 0.7,
    },
  });
  return getResponseText(response).trim();
};

const runPrompt = async (prompt) => {
  if (!ai) {
    console.error('Gemini API Error: GEMINI_API_KEY is missing');
    return fallbackForPrompt(prompt);
  }

  try {
    return await generateWithModel(DEFAULT_MODEL, prompt);
  } catch (error) {
    console.error(`Gemini API Error (${DEFAULT_MODEL}):`, error.message);
    if (FALLBACK_MODEL && FALLBACK_MODEL !== DEFAULT_MODEL) {
      try {
        return await generateWithModel(FALLBACK_MODEL, prompt);
      } catch (fallbackError) {
        console.error(`Gemini API Error (${FALLBACK_MODEL}):`, fallbackError.message);
      }
    }
    return fallbackForPrompt(prompt);
  }
};

exports.chat = async (messages = [], userContext = null, user = null) => {
  const history = messages
    .map((m) => `${m.role === 'ai' ? 'Assistant' : 'User'}: ${m.content}`)
    .join('\n');
  const context = userContext
    ? `Context: ${JSON.stringify(userContext)}`
    : user
      ? `Context: user=${user.name || 'student'}`
      : '';
  const prompt = `${SYSTEM_PROMPT}\n${context}\n${history}\nAssistant:`;
  return runPrompt(prompt);
};

exports.evaluateAndSummarize = async (topic, description, subject) => {
  try {
    const prompt = `${SYSTEM_PROMPT}
Evaluate this note and return JSON:
{"qualityScore":number,"summary":"string","keyPoints":["a","b","c"]}
Subject: ${subject}
Topic: ${topic}
Description: ${description}`;
    const txt = await runPrompt(prompt);
    return parseJson(txt, { qualityScore: 50, summary: description.slice(0, 200), keyPoints: [] });
  } catch {
    return { qualityScore: 50, summary: description.slice(0, 200), keyPoints: [] };
  }
};

exports.generateQuiz = async (topic, subject, difficulty = 'Intermediate', count = 5) => {
  try {
    const prompt = `${SYSTEM_PROMPT}
Generate ${count} MCQ questions and return ONLY JSON array:
[{"question":"...","options":["A","B","C","D"],"correctAnswer":0,"explanation":"..."}]
Topic: ${topic}
Subject: ${subject}
Difficulty: ${difficulty}`;
    const txt = await runPrompt(prompt);
    return parseJson(txt, []);
  } catch {
    return [];
  }
};

exports.generateStudyPlan = async ({ subjects = [], hoursPerDay = 3, goal = '', weakAreas = [] } = {}) => {
  try {
    const prompt = `${SYSTEM_PROMPT}
Create a 7-day study plan and return ONLY JSON:
{"days":[{"day":"Monday","date":"","sessions":[{"subject":"","topic":"","duration":60,"type":"study"}]}]}
Subjects: ${subjects.join(', ')}
Hours/day: ${hoursPerDay}
Goal: ${goal}
Weak Areas: ${weakAreas.join(', ')}`;
    const txt = await runPrompt(prompt);
    return parseJson(txt, { days: [] });
  } catch {
    return { days: [] };
  }
};
exports.generateDailySummary = async (logs) => {
  try {
    const logsContext = logs.map(l => `- Subject: ${l.subject}, Topic: ${l.topic}, Duration: ${l.studyDuration}m, Score: ${l.aiQualityScore}`).join('\n');
    const prompt = `${SYSTEM_PROMPT}
Analyze these study logs from the past 24 hours.
Return ONLY JSON:
{"summary":"A brief encouraging summary of what they studied","weakAreas":["area1","area2"],"suggestedNextTopic":"Topic name to study next"}
Logs:
${logsContext}`;
    const txt = await runPrompt(prompt);
    return parseJson(txt, { summary: "Great job studying recently! Keep up the momentum.", weakAreas: [], suggestedNextTopic: "Review recent materials" });
  } catch {
    return { summary: "Great job studying recently! Keep up the momentum.", weakAreas: [], suggestedNextTopic: "Review recent materials" };
  }
};

exports.generateFlashcards = async (logDescription) => {
  try {
    const prompt = `${SYSTEM_PROMPT}
Extract 3-5 core concepts from the following study log text and format them as flashcards for spaced repetition.
Return ONLY a valid JSON array in this format:
[
  { 
    "conceptName": "Short Tag/Topic", 
    "frontContent": "Clear, concise question or concept name", 
    "backContent": "Detailed definition or answer" 
  }
]
184: Log Text: ${logDescription}`;
    const txt = await runPrompt(prompt);
    return parseJson(txt, []);
  } catch {
    return [];
  }
};

exports.generateStudyMaterial = async ({ content, subject, goal, format, difficulty, length }) => {
  try {
    let formatInstruction = "";
    let jsonStructure = "";

    switch (format) {
      case 'Notes':
        formatInstruction = "Clean, structured notes with headings, key definitions, and examples.";
        jsonStructure = `{"headings": ["string"], "keyDefinitions": [{"term": "string", "definition": "string"}], "examples": ["string"], "content": "detailed structured markdown string"}`;
        break;
      case 'Flashcards':
        formatInstruction = "Short, precise Q/A flashcards.";
        jsonStructure = `[{"front": "Question/Term", "back": "Answer/Definition"}]`;
        break;
      case 'Quiz':
        formatInstruction = "5-10 multiple choice questions with 4 options each, marking the correct answer index (0-3), and providing an explanation.";
        jsonStructure = `[{"question": "string", "options": ["A", "B", "C", "D"], "correctAnswer": 0, "explanation": "string"}]`;
        break;
      case 'Fill in the blanks':
        formatInstruction = "Sentences with important keywords removed (replaced by ____). Answers provided separately.";
        jsonStructure = `[{"sentenceWithBlank": "string", "answer": "string"}]`;
        break;
      case 'Written answers':
        formatInstruction = "Long-form written answers in an exam-ready format based on potential questions from the text.";
        jsonStructure = `[{"question": "string", "answer": "string"}]`;
        break;
      case 'Podcast':
        formatInstruction = "A conversational, easy-to-understand podcast-style explanation involving a Host and an Expert Guest.";
        jsonStructure = `{"title": "string", "script": [{"speaker": "Host/Guest", "text": "string"}]}`;
        break;
      case 'AI Tutor':
        formatInstruction = "Step-by-step teaching explanation with simple examples.";
        jsonStructure = `{"topic": "string", "steps": [{"stepTitle": "string", "explanation": "string", "example": "string"}]}`;
        break;
      default:
        formatInstruction = "Clean, structured summary.";
        jsonStructure = `{"summary": "string"}`;
    }

    const prompt = `${SYSTEM_PROMPT}
You are an Intelligent AI Study Assistant.
The user wants: ${format}
Goal: ${goal}
Subject: ${subject}
Difficulty: ${difficulty}
Length/Detail: ${length}

Instructions:
${formatInstruction}

Return ONLY valid JSON matching this structure:
${jsonStructure}

Content to analyze:
${content}`;

    const txt = await runPrompt(prompt);
    return parseJson(txt, null);
  } catch (err) {
    console.error("AI Study Assistant Error:", err);
    return null;
  }
};

exports.generateStudyRoadmap = async ({ subject, topic, content, difficulty, goal }) => {
  try {
    const prompt = `${SYSTEM_PROMPT}
You are an Advanced AI Study Planner and Learning Strategist.
Generate a structured "Study Roadmap" in a visual, topic-by-topic map format.

Subject: ${subject}
Topic: ${topic || 'General Overview'}
Content Provided: ${content || 'None'}
Difficulty: ${difficulty}
Goal: ${goal}

Create a structured learning path with 5 levels:
1. Foundations (Basic concepts, definitions, prerequisites)
2. Core Topics (Key concepts logically ordered)
3. Advanced Concepts (Deep topics, optimization)
4. Practice & Application (Suggested problems, real-world use cases)
5. Revision Plan (What to revise, checkpoints)

Return ONLY a valid JSON object strictly matching this structure:
{
  "subject": "string",
  "topic": "string",
  "roadmap": [
    {
      "level": "Foundations",
      "topics": ["topic 1", "topic 2"]
    },
    {
      "level": "Core",
      "topics": ["topic 1", "topic 2"]
    },
    {
      "level": "Advanced",
      "topics": ["topic 1"]
    },
    {
      "level": "Practice",
      "topics": ["topic 1"]
    },
    {
      "level": "Revision",
      "topics": ["topic 1"]
    }
  ]
}`;

    const txt = await runPrompt(prompt);
    const fallback = {
      subject: subject || "General",
      topic: topic || "Overview",
      roadmap: [
        { level: "Foundations", topics: ["Failed to generate roadmap"] },
        { level: "Core", topics: [] },
        { level: "Advanced", topics: [] },
        { level: "Practice", topics: [] },
        { level: "Revision", topics: [] }
      ]
    };
    return parseJson(txt, fallback);
  } catch (err) {
    console.error("AI Study Roadmap Error:", err);
    return null;
  }
};
