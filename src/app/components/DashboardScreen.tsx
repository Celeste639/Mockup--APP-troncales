import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Clock, LogOut, User, Building2, AlertTriangle } from "lucide-react";

interface DashboardScreenProps {
  driverId: string;
  company: string;
  onLogout: () => void;
  onNavigate: (screen: string) => void;
}

export function DashboardScreen({
  driverId,
  company,
  onLogout,
  onNavigate,
}: DashboardScreenProps) {
  const [isInService, setIsInService] = useState(false);
  const [serviceTime, setServiceTime] = useState(0);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isInService) {
      interval = setInterval(() => {
        setServiceTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isInService]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleMainAction = () => {
    if (!isInService) {
      setIsInService(true);
      setServiceTime(0);
    } else {
      onNavigate("hdr-selector");
    }
  };

  const isRetention = serviceTime > 14400;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Chofer</p>
              <p className="text-foreground">{driverId}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onLogout}
            className="text-muted-foreground hover:text-foreground"
          >
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
        <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <Building2 className="w-4 h-4" />
          <span>{company}</span>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-6">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isOnline ? "bg-green-500" : "bg-red-500"} animate-pulse`} />
          <span className="text-sm text-muted-foreground">
            {isOnline ? "Sincronizado" : "Modo Local"}
          </span>
        </div>

        {isInService && (
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Clock className="w-5 h-5" />
              <span>Tiempo en Servicio</span>
            </div>
            <div className="text-5xl text-primary tabular-nums">
              {formatTime(serviceTime)}
            </div>
            {isRetention && (
              <Badge
                variant="destructive"
                className="gap-2 px-4 py-2 bg-destructive/20 text-destructive border-destructive/50"
              >
                <AlertTriangle className="w-4 h-4" />
                RETENCIÓN ACTIVA
              </Badge>
            )}
          </div>
        )}

        <Button
          onClick={handleMainAction}
          className="w-full max-w-sm h-32 text-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
        >
          {!isInService ? "INGRESO A DEPÓSITO" : "CONTINUAR"}
        </Button>

        {isInService && (
          <div className="w-full max-w-sm space-y-3">
            <Button
              onClick={() => onNavigate("hdr-selector")}
              variant="outline"
              className="w-full h-12 border-border text-foreground"
            >
              Salida de depósito
            </Button>
          </div>
        )}
      </div>

      <div className="p-4 text-center text-xs text-muted-foreground">
        Última sincronización: {new Date().toLocaleTimeString()}
      </div>
    </div>
  );
}
