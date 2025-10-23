// Simulated AI responses for different types of queries
const RESPONSES = {
  greeting: [
    "Hello! I'm an AI assistant. How can I help you today?",
    "Hi there! I'm here to assist you with any questions or tasks you might have.",
    "Greetings! I'm ready to help you with whatever you need.",
  ],
  coding: [
    "I'd be happy to help you with coding! Here's a solution:\n\n```javascript\nfunction example() {\n  return 'Hello, World!';\n}\n```\n\nThis function demonstrates basic JavaScript syntax.",
    "Let me help you with that code. Here's an approach:\n\n```python\ndef example():\n    return 'Hello, World!'\n```\n\nThis Python function shows the same concept.",
  ],
  explanation: [
    "That's a great question! Let me explain:\n\n1. **First point**: This is the main concept\n2. **Second point**: Here's how it works\n3. **Third point**: This is why it's important\n\nThe key takeaway is that understanding these concepts will help you in your work.",
    "I'll break this down for you:\n\n- **Concept A**: This explains the first part\n- **Concept B**: This covers the second aspect\n- **Concept C**: This ties everything together\n\nDoes this help clarify things?",
  ],
  general: [
    "That's an interesting question! Let me think about this...\n\nBased on what you've described, I believe the best approach would be to consider multiple factors and weigh the pros and cons of each option.\n\nHere are some key points to consider:\n\n1. **Factor 1**: This is important because...\n2. **Factor 2**: This matters because...\n3. **Factor 3**: This should be considered because...\n\nWhat do you think about this approach?",
    "I understand what you're asking. Let me provide a comprehensive answer:\n\n**Main Answer**: The core concept here is...\n\n**Supporting Details**:\n- Point 1: Explanation\n- Point 2: More details\n- Point 3: Additional context\n\n**Conclusion**: To summarize, the key takeaway is...",
  ],
};

// Simulate thinking time (1-3 seconds)
const getThinkingTime = () => Math.random() * 2000 + 1000;

// Generate a response based on the user's message
export const generateResponse = async (
  userMessage: string
): Promise<string> => {
  // Simulate thinking time
  await new Promise((resolve) => setTimeout(resolve, getThinkingTime()));

  const message = userMessage.toLowerCase();

  // Determine response type based on keywords
  if (
    message.includes("hello") ||
    message.includes("hi") ||
    message.includes("hey")
  ) {
    return RESPONSES.greeting[
      Math.floor(Math.random() * RESPONSES.greeting.length)
    ];
  }

  if (
    message.includes("code") ||
    message.includes("function") ||
    message.includes("javascript") ||
    message.includes("python")
  ) {
    return RESPONSES.coding[
      Math.floor(Math.random() * RESPONSES.coding.length)
    ];
  }

  if (
    message.includes("explain") ||
    message.includes("how") ||
    message.includes("what") ||
    message.includes("why")
  ) {
    return RESPONSES.explanation[
      Math.floor(Math.random() * RESPONSES.explanation.length)
    ];
  }

  // Default response
  return RESPONSES.general[
    Math.floor(Math.random() * RESPONSES.general.length)
  ];
};

// Available AI models
export const AI_MODELS = [
  { id: "gpt-4", name: "GPT-4", description: "Most capable model" },
  { id: "gpt-4o-mini", name: "GPT-4o mini", description: "Faster and cheaper" },
  {
    id: "gpt-3.5-turbo",
    name: "GPT-3.5 Turbo",
    description: "Fast and efficient",
  },
] as const;

export type AIModel = (typeof AI_MODELS)[number];
