import { useState, useCallback } from "react";
import { useSocket, useSpeechRecognition } from "@/hooks";
import  { RecordButton, LanguageSelector, ConnectionStatus, TranslationList } from "@/components";
import  { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type  { SupportedLanguage } from "@/types";
import {Trash2 } from "lucide-react";



function App() {
  const [targetLanguage, setTargetLanguage] = useState<SupportedLanguage>("spanish");
  const {isConnected, translations, sendForTranslation, clearTranslations} = useSocket();

  const handleSpeechResult = useCallback((text: string) => {
    sendForTranslation(text, targetLanguage);
  }, [targetLanguage, sendForTranslation]);

  const { isSupported, status, error, interimText, startRecording, stopRecording } = useSpeechRecognition({ onResult: handleSpeechResult, language: targetLanguage });

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b p-4">
        <div className="container mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold">Voice Translator</h1>
            <ConnectionStatus isConnected={isConnected} />
            </div>  
      </header>
      <main className="container mx-auto p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <Card>
            <CardContent>
              <div className="flex flex-col items-center gap-6">
                <LanguageSelector value={targetLanguage} onChange={setTargetLanguage} disabled={status === 'recording'} />
                <RecordButton
                  status={status}
                  onStart={startRecording}
                  onStop={stopRecording}
                  disabled={!isSupported || !isConnected}
                />
              {error && <p className="text-sm text-destructive mt-4">{error}</p>}
            </div>
          </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row justify-between items-center">
              <CardTitle>Translations</CardTitle>
              {translations.length > 0 && (
                <Button variant="link" size="sm" onClick={clearTranslations}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear
                </Button>
              )}

            </CardHeader>
            <CardContent>
              <TranslationList translations={translations} interimText={interimText} />
            </CardContent>

          </Card>
        </div>
        </main>
      </div>
  
    );
  }

export default App;