import { Button } from "./ui/button";
import { Mic, Square } from "lucide-react";
import type { RecordingStatus } from "@/types";



interface RecordButtonProps {
    status: RecordingStatus;
    onStart: () => void;
    onStop: () => void;
    disabled?: boolean;
}


export const RecordButton = ({ status, onStart, onStop, disabled }: RecordButtonProps) => {
    const isRecording = status === "recording";

    return (
        <div className="flex flex-col items-center gap-4">
            <Button
                size="lg"
                variant={isRecording ? "destructive" : "default"}
                onClick={isRecording ? onStop : onStart}
                disabled={disabled}
                className="w-24 h-24 rounded-full"

            >
                {isRecording ? <Square className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
            </Button>
            <div className="text-sm text-muted-foreground">
                {isRecording ? "Recording..." : "Click to Record"}
            </div>
        </div>
    );
}

