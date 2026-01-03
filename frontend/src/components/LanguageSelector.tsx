import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from "@/types";


interface LanguageSelectorProps {
    value: SupportedLanguage;
    onChange: (language: SupportedLanguage) => void;
    disabled?: boolean;
}


export const LanguageSelector = ({ value, onChange, disabled }: LanguageSelectorProps) => {
    return (
        <Select value={value} onValueChange={onChange} disabled={disabled}>
            <SelectTrigger className="w-48">
                <SelectValue/>
            </SelectTrigger>
            <SelectContent>
                {SUPPORTED_LANGUAGES.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                        <span className="mr-2">{lang.flag}</span> {lang.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

