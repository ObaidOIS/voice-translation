import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Translation } from "@/types";
import { Loader2 } from "lucide-react";





interface TranslationCardProps {
    translation: Translation;
}


export const TranslationCard = ({ translation }: TranslationCardProps) => {
    return (
        <Card>
            <CardContent className="pt-4">
                <div className="flex justify-between items-start mb-3">
                    <Badge variant={translation.status === "completed" ? "default" : "secondary"}>
                        {translation.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                        {translation.timestamp.toLocaleString()}
                    </span>
                </div>
                <div className="space-y-4">
                    <div>
                        <p className="text-xs text-muted-foreground mb-1 ">You Said: </p>
                        <p>{translation.originalText}</p>
                    </div>
                    {translation.status === "completed" && (
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Translation: </p>
                            <p>{translation.translatedText}</p>
                        </div>
                    )}
                    {translation.status === "processing" && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Translating...</span>
                        </div>
                    )}
                    </div>
            </CardContent>

        </Card>
    );
}


