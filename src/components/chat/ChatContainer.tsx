import React from "react";
import { ChatMessages } from "./ChatMessages";
import { ChatInput } from "./ChatInput";
import styles from "./ChatContainer.module.css";

export const ChatContainer: React.FC = () => {
  return (
    <div className={styles.chatContainer}>
      <ChatMessages />
      <ChatInput />
    </div>
  );
};
