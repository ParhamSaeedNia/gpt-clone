import React, { useState, useRef, useEffect } from "react";
import { useChatStore } from "../../hooks/useChatStore";
import { useStreaming } from "../../hooks/useStreaming";
import { generateResponse } from "../../services/fakeApi";
import styles from "./ChatInput.module.css";

export const ChatInput: React.FC = () => {
  const { activeChatId, addMessage, isStreaming, setStreaming } =
    useChatStore();
  const { simulateStreaming } = useStreaming();
  const [input, setInput] = useState("");
  const [isComposing, setIsComposing] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  }, [input]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim() || !activeChatId || isStreaming) return;

    const userMessage = input.trim();
    setInput("");

    // Add user message
    const userMessageId = addMessage(activeChatId, {
      role: "user",
      content: userMessage,
    });

    // Add assistant message placeholder
    const assistantMessageId = addMessage(activeChatId, {
      role: "assistant",
      content: "",
    });

    try {
      // Generate response
      const response = await generateResponse(userMessage);

      // Simulate streaming
      simulateStreaming(activeChatId, assistantMessageId, response);
    } catch (error) {
      console.error("Error generating response:", error);
      // Update message with error
      addMessage(activeChatId, {
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && !isComposing) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleCompositionStart = () => {
    setIsComposing(true);
  };

  const handleCompositionEnd = () => {
    setIsComposing(false);
  };

  const handleStopStreaming = () => {
    setStreaming(false);
  };

  const isDisabled = !input.trim() || isStreaming;

  return (
    <div className={styles.inputContainer}>
      <form onSubmit={handleSubmit} className={styles.inputForm}>
        <div className={styles.inputWrapper}>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onCompositionStart={handleCompositionStart}
            onCompositionEnd={handleCompositionEnd}
            placeholder="Message GPT Clone..."
            className={styles.textarea}
            rows={1}
            disabled={isStreaming}
          />

          <div className={styles.inputActions}>
            {isStreaming ? (
              <button
                type="button"
                onClick={handleStopStreaming}
                className={styles.stopButton}
                title="Stop generating"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="6" y="6" width="12" height="12" rx="2" />
                </svg>
              </button>
            ) : (
              <button
                type="submit"
                disabled={isDisabled}
                className={`${styles.sendButton} ${
                  isDisabled ? styles.disabled : ""
                }`}
                title="Send message (Enter)"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className={styles.inputFooter}>
          <div className={styles.inputHint}>
            <span>Press Enter to send, Shift+Enter for new line</span>
          </div>
          {isStreaming && (
            <div className={styles.streamingStatus}>
              <div className={styles.streamingDot}></div>
              <span>AI is typing...</span>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};
