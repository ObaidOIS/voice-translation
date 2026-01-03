import { TranslationCard } from "./TranslationCard";
import type { Translation } from "@/types";


interface TranslationListProps {
    translations: Translation[];
    interimText: string;
}



export const TranslationList = ({ translations, interimText }: TranslationListProps) => {
    if (translations.length === 0 && !interimText) {
        return (
            <p className="text-center text-muted-foreground mt-10">
                No translations yet. Start speaking to see translations here.
            </p>
        );
    }
    
    return (
        <div className="space-y-4">
            {translations.map((translation) => (
                <TranslationCard key={translation.id} translation={translation} />
            ))}
            {interimText && (
                <div className="p-4 border border-dashed rounded-md text-muted-foreground">
                    <p className="text-xs text-muted-foreground mb-1">Listening:</p>
                    <p>{interimText}</p>
                </div>
            )}
        </div>
    );
}