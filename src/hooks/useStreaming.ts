import { useCallback } from "react";
import { useChatStore } from "./useChatStore";

interface UseStreamingReturn {
  simulateStreaming: (
    chatId: string,
    messageId: string,
    fullResponse: string,
    onComplete?: () => void
  ) => void;
  stopStreaming: () => void;
}

export const useStreaming = (): UseStreamingReturn => {
  const { updateMessage, setStreaming } = useChatStore();

  const simulateStreaming = useCallback(
    (
      chatId: string,
      messageId: string,
      fullResponse: string,
      onComplete?: () => void
    ) => {
      setStreaming(true, messageId);

      // Split response into tokens (words)
      const tokens = fullResponse.split(" ");
      let currentContent = "";
      let tokenIndex = 0;

      const streamNextToken = () => {
        if (tokenIndex < tokens.length) {
          currentContent += (tokenIndex > 0 ? " " : "") + tokens[tokenIndex];
          updateMessage(chatId, messageId, currentContent);
          tokenIndex++;

          // Random delay between 30-80ms
          const delay = Math.random() * 50 + 30;
          setTimeout(streamNextToken, delay);
        } else {
          setStreaming(false);
          onComplete?.();
        }
      };

      // Start streaming after a short delay
      setTimeout(streamNextToken, 100);
    },
    [updateMessage, setStreaming]
  );

  const stopStreaming = useCallback(() => {
    setStreaming(false);
  }, [setStreaming]);

  return {
    simulateStreaming,
    stopStreaming,
  };
};
