import React from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import { Message } from "../../hooks/useChatStore";
import styles from "./MessageBubble.module.css";

interface MessageBubbleProps {
  message: Message;
  isStreaming?: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  isStreaming = false,
}) => {
  const isUser = message.role === "user";
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={`${styles.messageBubble} ${
        isUser ? styles.user : styles.assistant
      }`}
    >
      <div className={styles.messageContent}>
        {isUser ? (
          <div className={styles.userMessage}>{message.content}</div>
        ) : (
          <div className={styles.assistantMessage}>
            <ReactMarkdown
              rehypePlugins={[rehypeHighlight]}
              className="markdown-content"
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || "");
                  return !inline && match ? (
                    <pre className={styles.codeBlock}>
                      <code className={className} {...props}>
                        {children}
                      </code>
                    </pre>
                  ) : (
                    <code className={styles.inlineCode} {...props}>
                      {children}
                    </code>
                  );
                },
                pre({ children }) {
                  return <div className={styles.preWrapper}>{children}</div>;
                },
                p({ children }) {
                  return <p className={styles.paragraph}>{children}</p>;
                },
                ul({ children }) {
                  return <ul className={styles.list}>{children}</ul>;
                },
                ol({ children }) {
                  return <ol className={styles.orderedList}>{children}</ol>;
                },
                li({ children }) {
                  return <li className={styles.listItem}>{children}</li>;
                },
                h1({ children }) {
                  return <h1 className={styles.heading1}>{children}</h1>;
                },
                h2({ children }) {
                  return <h2 className={styles.heading2}>{children}</h2>;
                },
                h3({ children }) {
                  return <h3 className={styles.heading3}>{children}</h3>;
                },
                blockquote({ children }) {
                  return (
                    <blockquote className={styles.blockquote}>
                      {children}
                    </blockquote>
                  );
                },
                table({ children }) {
                  return (
                    <div className={styles.tableWrapper}>
                      <table className={styles.table}>{children}</table>
                    </div>
                  );
                },
                th({ children }) {
                  return <th className={styles.tableHeader}>{children}</th>;
                },
                td({ children }) {
                  return <td className={styles.tableCell}>{children}</td>;
                },
              }}
            >
              {message.content}
            </ReactMarkdown>
            {isStreaming && (
              <div className={styles.streamingIndicator}>
                <div className={styles.typingDots}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className={styles.messageMeta}>
        <span className={styles.timestamp}>
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
};
