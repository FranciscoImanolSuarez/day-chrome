import { useState } from "react";
import { Settings, Plus, X, Key, MapPin } from "lucide-react";
import { Button } from "./Button/Button";
import { Input } from "./Input/Input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog/Dialog";

interface TimeZone {
  id: string;
  name: string;
  timezone: string;
}

interface SettingsModalProps {
  timeZones: TimeZone[];
  onAddTimeZone: (timeZone: { name: string; timezone: string }) => void;
  onRemoveTimeZone: (id: string) => void;
  onApiKeyChange: (apiKey: string) => void;
  currentApiKey: string;
}

const SettingsModal = ({ 
  timeZones, 
  onAddTimeZone, 
  onRemoveTimeZone, 
  onApiKeyChange, 
  currentApiKey 
}: SettingsModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newTimeZone, setNewTimeZone] = useState({ name: "", timezone: "" });
  const [apiKey, setApiKey] = useState(currentApiKey);

  const handleAddTimeZone = () => {
    if (newTimeZone.name && newTimeZone.timezone) {
      onAddTimeZone(newTimeZone);
      setNewTimeZone({ name: "", timezone: "" });
    }
  };

  const handleSaveApiKey = () => {
    onApiKeyChange(apiKey);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon"
          className="fixed top-6 right-6 bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 z-50"
        >
          <Settings size={20} />
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white/95 backdrop-blur-md max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings size={20} />
            Configuración
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* API Key Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Key size={16} />
              <h3 className="font-medium">API de OpenAI</h3>
            </div>
            <Input
              type="password"
              placeholder="sk-..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <p className="text-xs text-gray-600">
              Para generar imágenes con IA (opcional)
            </p>
            <Button onClick={handleSaveApiKey} size="sm" className="w-full">
              Guardar
            </Button>
          </div>

          {/* Time Zones Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <h3 className="font-medium">Zonas Horarias</h3>
            </div>
            
            {/* Add new timezone */}
            <div className="space-y-2">
              <Input
                placeholder="Ciudad (ej. Nueva York)"
                value={newTimeZone.name}
                onChange={(e) => setNewTimeZone({...newTimeZone, name: e.target.value})}
              />
              <Input
                placeholder="Zona (ej. America/New_York)"
                value={newTimeZone.timezone}
                onChange={(e) => setNewTimeZone({...newTimeZone, timezone: e.target.value})}
              />
              <Button onClick={handleAddTimeZone} size="sm" className="w-full">
                <Plus size={16} className="mr-2" />
                Agregar
              </Button>
            </div>

            {/* Existing timezones */}
            {timeZones.length > 0 && (
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {timeZones.map((tz) => (
                  <div key={tz.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm">{tz.name}</span>
                    <Button
                      onClick={() => onRemoveTimeZone(tz.id)}
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                    >
                      <X size={12} />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SettingsModal;
