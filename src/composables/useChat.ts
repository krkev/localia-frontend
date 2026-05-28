import { ref, Ref } from 'vue';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface UseChatReturn {
  messages: Ref<ChatMessage[]>;
  isLoading: Ref<boolean>;
  error: Ref<string | null>;
  addMessage: (role: 'user' | 'assistant', content: string) => ChatMessage;
  clearMessages: () => void;
}

export function useChat(): UseChatReturn {
  const messages = ref<ChatMessage[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const addMessage = (role: 'user' | 'assistant', content: string): ChatMessage => {
    const message: ChatMessage = {
      id: Date.now().toString(),
      role,
      content,
      timestamp: new Date(),
    };
    messages.value.push(message);
    return message;
  };

  const clearMessages = () => {
    messages.value = [];
  };

  return {
    messages,
    isLoading,
    error,
    addMessage,
    clearMessages,
  };
}
