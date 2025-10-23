# GPT Clone - ChatGPT-Style AI Chat Web App

A modern, responsive ChatGPT-style AI chat web application built with React, TypeScript, and Plain CSS. Features a clean, minimalist design with dark/light mode support, streaming text simulation, and markdown rendering.

## 🚀 Features

- **Modern UI/UX**: Clean, minimalist design inspired by ChatGPT
- **Dark/Light Mode**: Toggle between themes with persistent storage
- **Responsive Design**: Mobile-first approach with collapsible sidebar
- **Streaming Simulation**: Token-by-token text reveal for realistic AI responses
- **Markdown Support**: Full markdown rendering with syntax highlighting
- **Chat Management**: Create, rename, and delete chat conversations
- **Model Selection**: Choose between different AI models
- **Keyboard Shortcuts**: Enter to send, Shift+Enter for new lines
- **Auto-scroll**: Automatically scrolls to new messages
- **Local Storage**: Persists chats and theme preferences

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** + SWC for fast development
- **Zustand** for state management
- **React Markdown** + Rehype Highlight for markdown rendering
- **Plain CSS** with CSS Variables for theming
- **CSS Modules** for component styling

## 📁 Project Structure

```
src/
├── components/
│   ├── chat/
│   │   ├── ChatContainer.tsx
│   │   ├── ChatMessages.tsx
│   │   ├── ChatInput.tsx
│   │   ├── MessageBubble.tsx
│   │   └── *.module.css
│   ├── sidebar/
│   │   ├── Sidebar.tsx
│   │   └── Sidebar.module.css
│   └── header/
│       ├── Header.tsx
│       └── Header.module.css
├── hooks/
│   ├── useChatStore.ts
│   ├── useThemeStore.ts
│   └── useStreaming.ts
├── services/
│   └── fakeApi.ts
├── pages/
│   ├── ChatPage.tsx
│   └── ChatPage.module.css
├── App.tsx
├── main.tsx
└── index.css
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd gpt-clone
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design System

### CSS Variables

The app uses CSS custom properties for consistent theming:

```css
:root {
  --color-background: #ffffff;
  --color-text: #353740;
  --color-accent: #10a37f;
  --spacing-4: 1rem;
  --radius-md: 0.5rem;
  /* ... more variables */
}
```

### Theme Support

- **Light Mode**: Clean, bright interface
- **Dark Mode**: Dark background with high contrast text
- **Automatic**: Follows system preference on first visit
- **Persistent**: Remembers user's choice in localStorage

## 🧩 Key Components

### Chat Store (Zustand)

```typescript
interface ChatState {
  chats: Chat[];
  activeChatId: string | null;
  isStreaming: boolean;
  // ... actions
}
```

### Message Types

```typescript
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}
```

### Streaming Simulation

- Simulates realistic AI response timing
- Token-by-token text reveal
- Configurable delay between tokens (30-80ms)
- Stop streaming functionality

## 📱 Responsive Design

### Mobile (< 768px)

- Collapsible sidebar with overlay
- Touch-friendly interface
- Optimized typography and spacing
- Swipe gestures for navigation

### Desktop (≥ 769px)

- Fixed sidebar always visible
- Larger chat area
- Hover effects and animations
- Keyboard shortcuts

## 🎯 Features in Detail

### Chat Management

- **New Chat**: Create new conversations instantly
- **Chat History**: View all previous conversations
- **Rename Chats**: Click to edit chat titles
- **Delete Chats**: Remove unwanted conversations
- **Auto-save**: All changes persist automatically

### Message Features

- **Markdown Rendering**: Full support for markdown syntax
- **Code Highlighting**: Syntax highlighting for code blocks
- **Inline Code**: Styled inline code snippets
- **Tables**: Responsive table rendering
- **Lists**: Ordered and unordered lists
- **Blockquotes**: Styled quote blocks

### Input Features

- **Auto-resize**: Textarea grows with content
- **Keyboard Shortcuts**: Enter to send, Shift+Enter for new line
- **Streaming Indicator**: Visual feedback during AI responses
- **Stop Button**: Cancel ongoing responses
- **Placeholder Text**: Helpful input hints

## 🔧 Customization

### Adding New Themes

1. Add new CSS variables to `:root`
2. Create theme class (e.g., `.theme-custom`)
3. Update `useThemeStore` to support new theme
4. Add theme toggle in settings

### Customizing Styles

- Modify CSS variables in `src/index.css`
- Update component styles in `.module.css` files
- Use CSS custom properties for consistent theming

### Adding New AI Models

1. Update `AI_MODELS` array in `fakeApi.ts`
2. Add model-specific response logic
3. Update model selector UI

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by ChatGPT's design and functionality
- Built with modern React patterns and best practices
- Uses open-source libraries and tools

---

**Happy Chatting! 🤖💬**
