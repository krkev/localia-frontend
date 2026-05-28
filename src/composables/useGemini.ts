import { ref, Ref } from 'vue';
import { geminiService } from '@/api/services/geminiService';

export interface UseGeminiReturn {
  isLoading: Ref<boolean>;
  error: Ref<string | null>;
  sendMessage: (message: string) => Promise<string>;
  clearHistory: () => void;
}

export function useGemini(): UseGeminiReturn {
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const sendMessage = async (message: string): Promise<string> => {
    isLoading.value = true;
    error.value = null;

    try {
      const response = await geminiService.sendMessage(message);
      return response;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Une erreur est survenue';
      error.value = errorMessage;
      console.error('Gemini Error:', err);
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const clearHistory = () => {
    geminiService.clearHistory();
  };

  return {
    isLoading,
    error,
    sendMessage,
    clearHistory,
  };
}
