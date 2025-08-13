import { useState, useEffect } from "react";
import { Clock, MapPin } from "lucide-react";
import { generateRelaxingImage, type ImageResult } from "../services/imageService";
import { getInspirationalQuote, type Quote } from "../services/quotesService";
import SettingsModal from "../components/SettingsModal";
import FloatingPanel from "../components/FloatingPanel";

interface TimeZone {
  id: string;
  name: string;
  timezone: string;
}

const Index = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentQuote, setCurrentQuote] = useState<Quote>({ 
    text: "Respira profundo y disfruta este momento", 
    source: 'local' 
  });
  const [backgroundImage, setBackgroundImage] = useState<ImageResult>({ 
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80", 
    source: 'unsplash' 
  });
  const [timeZones, setTimeZones] = useState<TimeZone[]>([]);
  const [apiKey, setApiKey] = useState("");
  const [isLoadingImage, setIsLoadingImage] = useState(false);

  useEffect(() => {
    // Load API key from localStorage or Chrome storage
    const loadApiKey = async () => {
      if (typeof chrome !== 'undefined' && chrome.storage) {
        try {
          const result = await chrome.storage.sync.get(['openai-api-key']);
          setApiKey(result['openai-api-key'] || '');
        } catch (error) {
          const savedApiKey = localStorage.getItem('openai-api-key') || '';
          setApiKey(savedApiKey);
        }
      } else {
        const savedApiKey = localStorage.getItem('openai-api-key') || '';
        setApiKey(savedApiKey);
      }
    };
    loadApiKey();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Load initial quote and change every 30 seconds
    const loadNewQuote = async () => {
      try {
        const newQuote = await getInspirationalQuote();
        setCurrentQuote(newQuote);
      } catch (error) {
        console.error('Error loading quote:', error);
      }
    };

    loadNewQuote();
    const quoteTimer = setInterval(loadNewQuote, 30000);
    return () => clearInterval(quoteTimer);
  }, []);

  useEffect(() => {
    // Load initial image and change every 5 minutes
    const loadNewImage = async () => {
      setIsLoadingImage(true);
      try {
        const newImage = await generateRelaxingImage(apiKey);
        setBackgroundImage(newImage);
      } catch (error) {
        console.error('Error loading image:', error);
      } finally {
        setIsLoadingImage(false);
      }
    };

    loadNewImage();

    const bgTimer = setInterval(loadNewImage, 300000); // 5 minutes
    return () => clearInterval(bgTimer);
  }, [apiKey]);

  const formatTime = (date: Date, timezone?: string) => {
    return date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: timezone,
      hour12: false,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const addTimeZone = (newTimeZone: { name: string; timezone: string }) => {
    const newTz: TimeZone = {
      id: Date.now().toString(),
      name: newTimeZone.name,
      timezone: newTimeZone.timezone,
    };
    setTimeZones([...timeZones, newTz]);
  };

  const removeTimeZone = (id: string) => {
    setTimeZones(timeZones.filter(tz => tz.id !== id));
  };

  const handleApiKeyChange = async (newApiKey: string) => {
    setApiKey(newApiKey);
    
    // Save to Chrome storage if available, otherwise localStorage
    if (typeof chrome !== 'undefined' && chrome.storage) {
      try {
        await chrome.storage.sync.set({ 'openai-api-key': newApiKey });
      } catch (error) {
        localStorage.setItem('openai-api-key', newApiKey);
      }
    } else {
      localStorage.setItem('openai-api-key', newApiKey);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out ${isLoadingImage ? 'opacity-80' : 'opacity-100'}`}
        style={{
          backgroundImage: `url(${backgroundImage.url})`,
        }}
      />
      
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[0.5px]" />
        <SettingsModal
        timeZones={timeZones}
        onAddTimeZone={addTimeZone}
        onRemoveTimeZone={removeTimeZone}
        onApiKeyChange={handleApiKeyChange}
        currentApiKey={apiKey}
      /> 

      <FloatingPanel /> 
      
     <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8 text-white"> 
        
         <div className="text-center mb-8">
          <div className="text-8xl md:text-9xl font-light tracking-wider mb-4 drop-shadow-2xl">
            {formatTime(currentTime)}
          </div>
          <div className="text-xl md:text-2xl font-light opacity-90 capitalize drop-shadow-lg">
            {formatDate(currentTime)}
          </div>
        </div> 

        <div className="max-w-2xl text-center mb-12 mx-auto">
          <p className="text-lg md:text-xl font-light italic opacity-90 drop-shadow-lg transition-all duration-500">
            "{currentQuote.text}"
          </p>
          {currentQuote.author && (
            <p className="text-sm opacity-70 mt-2">— {currentQuote.author}</p>
          )}
          <div className="flex items-center justify-center gap-4 mt-2 text-xs opacity-60">
            {backgroundImage.source === 'ai' && <span>Imagen generada por IA ✨</span>}
            {currentQuote.source === 'api' && <span>Frase inspiradora 🌟</span>}
          </div>
        </div>

        {timeZones.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full max-w-4xl mx-auto">
            {timeZones.map((tz) => (
              <div
                key={tz.id}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center hover:bg-white/15 transition-all duration-300"
              >
                <div className="flex items-center justify-center mb-2">
                  <MapPin size={20} className="mr-2 opacity-70" />
                  <span className="font-medium">{tz.name}</span>
                </div>
                <div className="text-3xl font-light">
                  {formatTime(currentTime, tz.timezone)}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="absolute bottom-8 left-8">
          <div className="flex items-center space-x-2 text-white/70">
            <Clock size={24} />
            <span className="text-xl font-light">Today</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Index;