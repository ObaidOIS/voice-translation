import { useState, useCallback, useRef, useEffect } from 'react';
import type { RecordingStatus } from '@/types';

// TypeScript declarations for Web Speech API (not all browsers have types)
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

interface UseSpeechRecognitionProps {
  onResult: (transcript: string) => void;
  language?: string;
}

export function useSpeechRecognition({
  onResult,
  language = 'en-US',
}: UseSpeechRecognitionProps) {
  const [status, setStatus] = useState<RecordingStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [interimText, setInterimText] = useState('');

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const onResultRef = useRef(onResult);
  const statusRef = useRef(status);

  // Keep refs updated
  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  // Check browser support
  const SpeechRecognitionAPI =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const isSupported = Boolean(SpeechRecognitionAPI);

  const startRecording = useCallback(() => {
    if (!SpeechRecognitionAPI) {
      setError('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    // Create new recognition instance
    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = true; // Keep listening until stopped
    recognition.interimResults = true; // Get partial results as user speaks
    recognition.lang = language;

    recognition.onstart = () => {
      setStatus('recording');
      setError(null);
      setInterimText('');
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = '';
      let final = '';

      // Process all results
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          final += transcript;
        } else {
          interim += transcript;
        }
      }

      // Update interim text for live display
      setInterimText(interim);

      // When we have a final result, send it for translation
      if (final.trim()) {
        onResultRef.current(final.trim());
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', event.error);

      // Handle specific error types with user-friendly messages
      switch (event.error) {
        case 'not-allowed':
          setError('Microphone access was denied. Please allow microphone access in your browser settings.');
          setStatus('idle');
          break;
        case 'no-speech':
          // This is normal when user pauses, don't show error
          break;
        case 'audio-capture':
          setError('No microphone found. Please connect a microphone and try again.');
          setStatus('idle');
          break;
        case 'network':
          setError('Network error occurred. Please check your internet connection.');
          setStatus('idle');
          break;
        default:
          setError(`Speech recognition error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      // Auto-restart if still supposed to be recording
      if (statusRef.current === 'recording' && recognitionRef.current) {
        try {
          recognition.start();
        } catch {
          // Already started or other issue
          setStatus('idle');
        }
      } else {
        setStatus('idle');
      }
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (e) {
      console.error('Failed to start speech recognition:', e);
      setError('Failed to start speech recognition. Please try again.');
    }
  }, [SpeechRecognitionAPI, language]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.onend = null; // Prevent auto-restart
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setStatus('idle');
    setInterimText('');
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      }
    };
  }, []);

  return {
    isSupported,
    status,
    error,
    interimText,
    startRecording,
    stopRecording,
  };
}