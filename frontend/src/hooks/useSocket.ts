import { useEffect, useRef, useState, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import type { Translation } from '@/types';

const SOCKET_URL = 'http://localhost:3001';

// Generate unique ID for each translation request
const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export function useSocket() {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [translations, setTranslations] = useState<Translation[]>([]);

  useEffect(() => {
    // Initialize socket connection
    const socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    // Connection event handlers
    socket.on('connect', () => {
      console.log('✅ Socket connected:', socket.id);
      setIsConnected(true);
    });

    socket.on('disconnect', (reason) => {
      console.log('❌ Socket disconnected:', reason);
      setIsConnected(false);
    });

    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error.message);
      setIsConnected(false);
    });

    // Translation event handlers
    socket.on('translation_processing', ({ requestId }: { requestId: string }) => {
      setTranslations((prev) =>
        prev.map((t) =>
          t.id === requestId ? { ...t, status: 'processing' as const } : t
        )
      );
    });

    socket.on('translation_result', (data) => {
      setTranslations((prev) =>
        prev.map((t) =>
          t.id === data.requestId
            ? {
                ...t,
                translatedText: data.translatedText,
                status: 'completed' as const,
              }
            : t
        )
      );
    });

    socket.on('translation_error', (data) => {
      setTranslations((prev) =>
        prev.map((t) =>
          t.id === data.requestId
            ? {
                ...t,
                status: 'error' as const,
                error: data.error,
              }
            : t
        )
      );
    });

    // Cleanup on unmount to prevent memory leaks
    return () => {
      socket.disconnect();
    };
  }, []);

  // Send text for translation with optimistic update
  const sendForTranslation = useCallback((text: string, targetLanguage: string) => {
    if (!socketRef.current?.connected) {
      console.error('Socket not connected');
      return;
    }

    const id = generateId();

    // Optimistic update - add to state immediately for better UX
    setTranslations((prev) => [
      ...prev,
      {
        id,
        originalText: text,
        translatedText: '',
        targetLanguage,
        status: 'pending',
        timestamp: new Date(),
      },
    ]);

    // Send to server
    socketRef.current.emit('translate', {
      text,
      targetLanguage,
      requestId: id,
    });
  }, []);

  // Clear all translations
  const clearTranslations = useCallback(() => {
    setTranslations([]);
  }, []);

  return {
    isConnected,
    translations,
    sendForTranslation,
    clearTranslations,
  };
}