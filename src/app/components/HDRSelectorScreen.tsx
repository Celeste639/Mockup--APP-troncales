import { useState } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ArrowLeft, MapPin, CheckCircle2, XCircle, FileText } from "lucide-react";
import { Badge } from "./ui/badge";

interface HDRSelectorScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const mockHDRs = [
  { code: "HDR-2024-001", route: "Buenos Aires - Rosario" },
  { code: "HDR-2024-002", route: "Córdoba - Mendoza" },
  { code: "HDR-2024-003", route: "Santa Fe - Tucumán" },
];

const mockDestinations = [
  { id: 1, name: "Depósito Central Rosario", address: "Av. Belgrano 1234" },
  { id: 2, name: "Planta Industrial Norte", address: "Ruta 9 Km 45" },
  { id: 3, name: "Centro de Distribución Sur", address: "Calle 7 s/n" },
];

export function HDRSelectorScreen({
  onBack,
  onNavigate,
}: HDRSelectorScreenProps) {
  const [selectedHDR, setSelectedHDR] = useState("");
  const [showDestinations, setShowDestinations] = useState(false);
  const [showExtensionForm, setShowExtensionForm] = useState(false);
  const [hasExtension, setHasExtension] = useState(false);

  const handleHDRSelect = (value: string) => {
    setSelectedHDR(value);
    setShowDestinations(true);
    setShowExtensionForm(false);
    setHasExtension(false);
  };

  const handleConfirm = () => {
    onNavigate("stop-detail");
  };

  const handleMismatch = () => {
    setShowDestinations(false);
    setShowExtensionForm(true);
  };

  const handleExtensionContinue = () => {
    if (hasExtension) {
      onNavigate("stop-detail");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border p-4 flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-foreground">Selección de HDR</h1>
      </header>

      <div className="flex-1 p-6 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="hdr" className="text-foreground">
            Hoja de Ruta (HDR)
          </Label>
          <Select value={selectedHDR} onValueChange={handleHDRSelect}>
            <SelectTrigger
              id="hdr"
              className="h-12 bg-card border-border text-foreground"
            >
              <SelectValue placeholder="Seleccione un código HDR" />
            </SelectTrigger>
            <SelectContent>
              {mockHDRs.map((hdr) => (
                <SelectItem key={hdr.code} value={hdr.code}>
                  <div className="flex flex-col items-start">
                    <span className="text-foreground">{hdr.code}</span>
                    <span className="text-xs text-muted-foreground">
                      {hdr.route}
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {showDestinations && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-foreground">Destinos en esta Ruta</h2>
              <Badge variant="outline" className="border-primary text-primary">
                {mockDestinations.length} paradas
              </Badge>
            </div>

            <div className="space-y-3">
              {mockDestinations.map((destination, index) => (
                <div
                  key={destination.id}
                  className="bg-card border border-border rounded-lg p-4 space-y-2"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-foreground">{destination.name}</p>
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        <span>{destination.address}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleConfirm}
                className="flex-1 h-14 bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                CONFIRMAR
              </Button>
              <Button
                onClick={handleMismatch}
                variant="destructive"
                className="flex-1 h-14 gap-2"
              >
                <XCircle className="w-5 h-5" />
                NO COINCIDEN
              </Button>
            </div>
          </div>
        )}

        {showExtensionForm && (
          <div className="space-y-4">
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 space-y-3">
              <div className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-foreground">HDR no coincide</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Si recibió una extensión de la HDR, márquela para continuar
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-card rounded-lg">
                <Checkbox
                  id="extension"
                  checked={hasExtension}
                  onCheckedChange={(checked) => setHasExtension(checked as boolean)}
                  className="mt-1"
                />
                <Label
                  htmlFor="extension"
                  className="text-foreground leading-relaxed cursor-pointer flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Recibí una extensión de la Hoja de Ruta
                </Label>
              </div>

              <Button
                onClick={handleExtensionContinue}
                disabled={!hasExtension}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground gap-2 disabled:opacity-50"
              >
                <CheckCircle2 className="w-5 h-5" />
                CONTINUAR CON EXTENSIÓN
              </Button>

              <Button
                onClick={() => {
                  setShowExtensionForm(false);
                  setSelectedHDR("");
                }}
                variant="outline"
                className="w-full h-12 border-border text-foreground"
              >
                Volver a Seleccionar HDR
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
