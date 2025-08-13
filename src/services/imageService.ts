
// Service for generating relaxing images using AI or Unsplash as fallback
export interface ImageResult {
  url: string;
  source: 'ai' | 'unsplash';
}

const relaxingPrompts = [
  "A serene mountain landscape at dawn with soft morning light and mist",
  "Peaceful ocean waves gently touching a sandy beach at sunset",
  "A tranquil forest path with sunlight filtering through tall trees",
  "Calm lake reflecting mountains and clouds in soft natural light",
  "Minimalist zen garden with smooth stones and gentle water feature",
  "Soft rolling hills covered in wildflowers under a clear sky",
  "Peaceful bamboo forest with filtered green light",
  "Serene winter landscape with snow-covered trees and soft light"
];

const unsplashFallbackImages = [
  "photo-1470071459604-3b5ec3a7fe05", // foggy mountain summit
  "photo-1500375592092-40eb2168fd21", // ocean wave at beach
  "photo-1465146344425-f00d5f5c8f07", // orange flowers
  "photo-1482938289607-e9573fc25ebb", // river between mountains
  "photo-1509316975850-ff9c5deb0cd9", // pine trees
  "photo-1518495973542-4542c06a5843", // sunlight through trees
];

export const generateRelaxingImage = async (apiKey?: string): Promise<ImageResult> => {
  // Try AI generation first if API key is available
  if (apiKey) {
    try {
      const randomPrompt = relaxingPrompts[Math.floor(Math.random() * relaxingPrompts.length)];
      
      const response = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'dall-e-3',
          prompt: `Create a peaceful, minimalist, relaxing image: ${randomPrompt}. Style: soft lighting, calm colors, serene atmosphere, high quality photography style`,
          size: '1792x1024',
          quality: 'standard',
          n: 1,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        return {
          url: data.data[0].url,
          source: 'ai'
        };
      }
    } catch (error) {
      console.log('AI image generation failed, falling back to Unsplash:', error);
    }
  }

  // Fallback to Unsplash
  const randomImage = unsplashFallbackImages[Math.floor(Math.random() * unsplashFallbackImages.length)];
  return {
    url: `https://images.unsplash.com/${randomImage}?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80`,
    source: 'unsplash'
  };
};
