
import { useState } from "react";
import { Key, Settings } from "lucide-react";
import { Button } from "./Button/Button";
import { Input } from "./Input/Input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog/Dialog";

interface ApiKeyDialogProps {
  onApiKeyChange: (apiKey: string) => void;
  currentApiKey: string;
}

const ApiKeyDialog = ({ onApiKeyChange, currentApiKey }: ApiKeyDialogProps) => {
  const [apiKey, setApiKey] = useState(currentApiKey);
  const [isOpen, setIsOpen] = useState(false);

  const handleSave = async () => {
    onApiKeyChange(apiKey);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="sm"
          className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 hover:text-white transition-all duration-300"
        >
          <Settings size={16} className="mr-2" />
          Config IA
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white/95 backdrop-blur-md">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Key size={20} className="mr-2" />
            Configurar API de OpenAI
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">
              API Key de OpenAI (opcional)
            </label>
            <Input
              type="password"
              placeholder="sk-..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <p className="text-xs text-gray-600 mt-2">
              Con tu API key, las imágenes serán generadas por IA. Sin ella, usaremos Unsplash como respaldo.
            </p>
          </div>
          <Button onClick={handleSave} className="w-full">
            {apiKey ? 'Guardar API Key' : 'Usar Solo Unsplash'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ApiKeyDialog;
