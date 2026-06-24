import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";

interface LoginScreenProps {
  onLogin: (driverId: string, company: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (usuario && password && acceptTerms) {
      onLogin(usuario, "FlechaLog");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-2xl shadow-lg p-8 space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl text-foreground">Acceso a Flecha Log</h1>
            <p className="text-muted-foreground text-sm">
              Ingrese email y contraseña para acceder.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="usuario" className="text-foreground">
                Usuario
              </Label>
              <Input
                id="usuario"
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                className="h-12 bg-input border-border text-foreground"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 bg-input border-border text-foreground"
                required
              />
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="terms"
                checked={acceptTerms}
                onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                className="mt-1"
              />
              <Label
                htmlFor="terms"
                className="text-sm text-foreground leading-relaxed cursor-pointer"
              >
                He leído y acepto los "Términos y Condiciones" y "Política de
                Privacidad"
              </Label>
            </div>

            <Button
              type="submit"
              disabled={!acceptTerms}
              className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white disabled:opacity-50"
            >
              Ingresar
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
