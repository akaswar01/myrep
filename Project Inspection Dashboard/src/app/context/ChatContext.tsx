import { createContext, useContext, useState, ReactNode } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatContextType {
  isOpen: boolean;
  isMinimized: boolean;
  messages: Message[];
  isStreaming: boolean;
  isChatEnabled: boolean;
  setIsOpen: (open: boolean) => void;
  setIsMinimized: (minimized: boolean) => void;
  addMessage: (message: Message) => void;
  setIsStreaming: (streaming: boolean) => void;
  setIsChatEnabled: (enabled: boolean) => void;
  startInspection: (projectId: string) => void;
  resetChat: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isChatEnabled, setIsChatEnabled] = useState(false);

  const addMessage = (message: Message) => {
    setMessages((prev) => [...prev, message]);
  };

  const startInspection = async (projectId: string) => {
    setIsOpen(true);
    setIsMinimized(false);
    setMessages([]);
    setIsStreaming(true);
    setIsChatEnabled(false);

    // Simulate LLM streaming response
    const inspectionText = `🔍 Starting inspection for Project ID: ${projectId}

📊 Fetching project data from database...
✅ Data retrieved successfully!

📋 Project Overview:
- Total Audits: 6
- Total Checkpoints: 145
- Red Flags: 23
- Yellow Warnings: 45
- Green Checks: 67
- Not Applicable: 10

🔍 Analyzing audit compliance...
⚠️ Found 23 critical issues requiring immediate attention
⚠️ Found 45 moderate concerns needing review

📈 Generating detailed audit reports...
✅ Analysis complete!

The dashboard is now ready with all audit details. You can now explore the audits, checkpoints, and recommendations.`;

    // Stream the message character by character
    let currentText = '';
    for (let i = 0; i < inspectionText.length; i++) {
      currentText += inspectionText[i];
      await new Promise((resolve) => setTimeout(resolve, 20));
      setMessages([{ role: 'assistant', content: currentText }]);
    }

    setIsStreaming(false);
    setIsChatEnabled(true);
  };

  const resetChat = () => {
    setIsOpen(false);
    setIsMinimized(false);
    setMessages([]);
    setIsStreaming(false);
    setIsChatEnabled(false);
  };

  return (
    <ChatContext.Provider
      value={{
        isOpen,
        isMinimized,
        messages,
        isStreaming,
        isChatEnabled,
        setIsOpen,
        setIsMinimized,
        addMessage,
        setIsStreaming,
        setIsChatEnabled,
        startInspection,
        resetChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
