
// Service for fetching inspirational quotes with API and local fallback
export interface Quote {
  text: string;
  author?: string;
  source: 'api' | 'local';
}

const localQuotes = [
  "Todo momento es una oportunidad para empezar de nuevo",
  "La paz viene de dentro. No la busques fuera",
  "Hoy es el día perfecto para ser feliz",
  "Respira profundo y disfruta este momento",
  "Cada amanecer trae nuevas posibilidades",
  "La calma es el superpoder que todos necesitamos",
  "Encuentra la belleza en lo simple",
  "Tu serenidad es tu fortaleza",
  "El presente es un regalo, por eso se llama presente",
  "La felicidad no es un destino, es una forma de viajar",
  "Cada día es una nueva oportunidad para brillar",
  "La gratitud convierte lo que tenemos en suficiente",
  "Los pequeños momentos crean los grandes recuerdos",
  "Tu energía introduce tu día",
  "La vida es bella cuando decides verla así",
  "Sonríe, es la curva más hermosa de tu cuerpo",
  "El optimismo es la fe que conduce al logro",
  "Crea tu propia luz interior",
  "La paciencia es la clave de todos los tesoros",
  "Hoy es tu lienzo, píntalo hermoso",
  "El silencio es a veces la mejor respuesta",
  "Confía en el proceso de la vida",
  "Cada respiración es una segunda oportunidad",
  "La mindfulness es el arte de vivir el ahora",
  "Tu única competencia eres tú mismo de ayer",
  "La simplicidad es la máxima sofisticación",
  "El amor propio es el inicio de un romance eterno",
  "Las mejores cosas de la vida no son cosas",
  "La serenidad es la tranquilidad del alma",
  "Hoy es el mañana del que te preocupaste ayer"
];

export const getInspirationalQuote = async (): Promise<Quote> => {
  // Try to fetch from API first
  try {
    const response = await fetch('https://api.quotable.io/random?tags=inspirational,motivational,wisdom&minLength=20&maxLength=100');
    
    if (response.ok) {
      const data = await response.json();
      return {
        text: data.content,
        author: data.author,
        source: 'api'
      };
    }
  } catch (error) {
    console.log('API quote fetch failed, using local quotes:', error);
  }

  // Fallback to local quotes
  const randomQuote = localQuotes[Math.floor(Math.random() * localQuotes.length)];
  return {
    text: randomQuote,
    source: 'local'
  };
};
