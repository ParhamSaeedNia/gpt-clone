import React, { useEffect, useRef } from "react";
import { useChatStore } from "../../hooks/useChatStore";
import { MessageBubble } from "./MessageBubble";
import styles from "./ChatMessages.module.css";

export const ChatMessages: React.FC = () => {
  const { chats, activeChatId, isStreaming, streamingMessageId } =
    useChatStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((chat) => chat.id === activeChatId);
  const messages = activeChat?.messages || [];

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isStreaming]);

  // Auto-scroll to bottom when streaming content changes
  useEffect(() => {
    if (isStreaming) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isStreaming]);

  if (!activeChat) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyContent}>
          <div className={styles.emptyIcon}>
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h2 className={styles.emptyTitle}>Welcome to GPT Clone</h2>
          <p className={styles.emptyDescription}>
            Start a conversation by typing a message below.
          </p>
          <div className={styles.suggestions}>
            <h3 className={styles.suggestionsTitle}>Try asking:</h3>
            <div className={styles.suggestionChips}>
              <button className={styles.suggestionChip}>
                "Explain quantum computing"
              </button>
              <button className={styles.suggestionChip}>
                "Write a Python function"
              </button>
              <button className={styles.suggestionChip}>
                "What is machine learning?"
              </button>
              <button className={styles.suggestionChip}>
                "Help me plan a trip"
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyContent}>
          <div className={styles.emptyIcon}>
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h2 className={styles.emptyTitle}>Start a conversation</h2>
          <p className={styles.emptyDescription}>
            Send a message to begin chatting with the AI assistant.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.messagesContainer} ref={messagesContainerRef}>
      <div className={styles.messages}>
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isStreaming={isStreaming && streamingMessageId === message.id}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};
