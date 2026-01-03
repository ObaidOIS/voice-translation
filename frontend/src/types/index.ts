export interface Translation {
    id: string;
    originalText: string;
    translatedText: string;
    targetLanguage: string;
    status: 'pending' | 'processing' | 'completed' | 'error';
    error?: string;
    timestamp: Date;
}


export type RecordingStatus = 'idle' | 'recording' | 'processing';


export const SUPPORTED_LANGUAGES = [
    { value: 'spanish', label: 'Spanish', flag: '🇪🇸'},
    { value: 'french', label: 'French', flag: '🇫🇷'},
    { value: 'german', label: 'German', flag: '🇩🇪'},
    { value: 'chinese', label: 'Chinese', flag: '🇨🇳'},
    { value: 'japanese', label: 'Japanese', flag: '🇯🇵'},
    { value: 'russian', label: 'Russian', flag: '🇷🇺'},
    { value: 'italian', label: 'Italian', flag: '🇮🇹'}
] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]['value'];