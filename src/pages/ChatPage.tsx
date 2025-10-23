import React, { useState, useEffect } from "react";
import { useChatStore } from "../hooks/useChatStore";
import { useThemeStore } from "../hooks/useThemeStore";
import { AI_MODELS, type AIModel } from "../services/fakeApi";
import { Header } from "../components/header/Header";
import { Sidebar } from "../components/sidebar/Sidebar";
import { ChatContainer } from "../components/chat/ChatContainer";
import styles from "./ChatPage.module.css";

export const ChatPage: React.FC = () => {
  const { activeChatId, createNewChat } = useChatStore();
  const { theme } = useThemeStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState<AIModel>(AI_MODELS[0]);

  // Apply theme to document on mount
  useEffect(() => {
    document.documentElement.className = theme === "dark" ? "theme-dark" : "";
  }, [theme]);

  // Create initial chat if none exists
  useEffect(() => {
    if (!activeChatId) {
      createNewChat();
    }
  }, [activeChatId, createNewChat]);

  const handleMenuClick = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleModelChange = (model: AIModel) => {
    setSelectedModel(model);
  };

  return (
    <div className={styles.chatPage}>
      <Header
        onMenuClick={handleMenuClick}
        selectedModel={selectedModel}
        onModelChange={handleModelChange}
      />

      <div className={styles.mainContent}>
        <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(false)} />

        <div className={styles.chatArea}>
          <ChatContainer />
        </div>
      </div>
    </div>
  );
};
