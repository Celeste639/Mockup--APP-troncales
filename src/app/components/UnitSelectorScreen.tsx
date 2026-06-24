import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ArrowLeft, Truck, Info } from "lucide-react";
import { Badge } from "./ui/badge";

interface UnitSelectorScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function UnitSelectorScreen({
  onBack,
  onNavigate,
}: UnitSelectorScreenProps) {
  const [unitType, setUnitType] = useState("");
  const [tractorPlate, setTractorPlate] = useState("");
  const [trailerPlate, setTrailerPlate] = useState("");

  const handleUnitTypeChange = (value: string) => {
    setUnitType(value);
    if (value === "chasis") {
      setTrailerPlate("");
    }
  };

  const handleContinue = () => {
    if (tractorPlate && (unitType === "chasis" || trailerPlate)) {
      onNavigate("trip-commands");
    }
  };

  const needsTrailer = unitType === "tractor";
  const trailerDisabled = unitType === "chasis";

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
        <h1 className="text-foreground">Selección de Unidades</h1>
      </header>

      <div className="flex-1 p-6 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="unitType" className="text-foreground">
            Tipo de Unidad
          </Label>
          <Select value={unitType} onValueChange={handleUnitTypeChange}>
            <SelectTrigger
              id="unitType"
              className="h-12 bg-card border-border text-foreground"
            >
              <SelectValue placeholder="Seleccione tipo de unidad" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tractor">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4" />
                  <span>Tractor</span>
                </div>
              </SelectItem>
              <SelectItem value="chasis">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4" />
                  <span>Chasis</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {unitType && (
          <>
            <div className="space-y-2">
              <Label htmlFor="tractorPlate" className="text-foreground">
                Patente Principal
              </Label>
              <Input
                id="tractorPlate"
                type="text"
                placeholder="Ej: AB 123 CD"
                value={tractorPlate}
                onChange={(e) => setTractorPlate(e.target.value.toUpperCase())}
                className="h-12 bg-card border-border text-foreground uppercase"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="trailerPlate"
                  className={trailerDisabled ? "text-muted-foreground" : "text-foreground"}
                >
                  Semirremolque
                </Label>
                {needsTrailer && (
                  <Badge variant="outline" className="border-primary text-primary">
                    Requerido
                  </Badge>
                )}
                {trailerDisabled && (
                  <Badge variant="outline" className="border-muted text-muted-foreground">
                    No disponible
                  </Badge>
                )}
              </div>
              <Input
                id="trailerPlate"
                type="text"
                placeholder="Ej: EF 456 GH"
                value={trailerPlate}
                onChange={(e) => setTrailerPlate(e.target.value.toUpperCase())}
                disabled={trailerDisabled}
                className="h-12 bg-card border-border text-foreground uppercase disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {needsTrailer && (
              <div className="flex items-start gap-3 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">
                  Los tractores requieren la patente del semirremolque para
                  continuar.
                </p>
              </div>
            )}

            <Button
              onClick={handleContinue}
              disabled={!tractorPlate || (needsTrailer && !trailerPlate)}
              className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
            >
              Continuar
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
