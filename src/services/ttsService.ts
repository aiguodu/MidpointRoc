/**
 * TTS Service Module
 * Handles text-to-speech requests and playback state.
 * Currently uses a simulation for frontend development.
 * Replace the fetch URL with your actual backend endpoint when ready.
 */

export type TTSStatus = 'idle' | 'loading' | 'playing' | 'paused';

interface TTSOptions {
  text: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (err: Error) => void;
}

class TTSService {
  private currentAudio: HTMLAudioElement | null = null;
  private simulationTimeout: number | null = null;
  private isSimulating = false;

  async play({ text, onStart, onEnd, onError }: TTSOptions) {
    this.stop(); // Stop any currently playing audio

    try {
      // --- BACKEND INTEGRATION POINT ---
      // Uncomment and modify the fetch call below when your backend is ready.
      /*
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      if (!response.ok) throw new Error('TTS request failed');
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      this.currentAudio = new Audio(url);
      
      this.currentAudio.onplay = () => onStart?.();
      this.currentAudio.onended = () => {
        URL.revokeObjectURL(url);
        onEnd?.();
      };
      this.currentAudio.onerror = () => onError?.(new Error('Audio playback failed'));
      
      await this.currentAudio.play();
      return;
      */

      // --- SIMULATION FOR FRONTEND DEV ---
      // Simulates network delay and reading time based on text length
      this.isSimulating = true;
      
      // Simulate 500ms network latency
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (!this.isSimulating) return; // Check if stopped during loading
      
      onStart?.();
      
      // Estimate reading time: ~4 characters per second
      const readingTimeMs = Math.max(2000, (text.length / 4) * 1000);
      
      this.simulationTimeout = window.setTimeout(() => {
        this.isSimulating = false;
        onEnd?.();
      }, readingTimeMs);

    } catch (err) {
      console.error('TTS Error:', err);
      onError?.(err instanceof Error ? err : new Error(String(err)));
    }
  }

  stop() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if (this.simulationTimeout) {
      clearTimeout(this.simulationTimeout);
      this.simulationTimeout = null;
    }
    this.isSimulating = false;
  }
}

export const ttsService = new TTSService();
