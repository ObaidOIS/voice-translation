import { Badge } from "@/components/ui/badge";
import  { Wifi, WifiOff } from "lucide-react";


interface ConnectionStatusProps {
    isConnected: boolean;
}



export const ConnectionStatus = ({ isConnected }: ConnectionStatusProps) => {
    return (
        <Badge variant={isConnected ? "default" : "destructive"}
            className="flex items-center gap-1"
        >
            {isConnected ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
            {isConnected ? "Connected" : "Disconnected"}
        </Badge>
    );
}



