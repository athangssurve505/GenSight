import axios from 'axios';

class GeminiService {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    this.baseURL = 'https://generativelanguage.googleapis.com/v1beta/models';
    this.model = 'gemini-pro';
  }

  /**
   * Generate content using Gemini API
   */
  async generateContent(prompt, systemContext = '') {
    try {
      if (!this.apiKey) {
        throw new Error('GEMINI_API_KEY not configured');
      }

      const fullPrompt = systemContext ? `${systemContext}\n\n${prompt}` : prompt;

      const response = await axios.post(
        `${this.baseURL}/${this.model}:generateContent?key=${this.apiKey}`,
        {
          contents: [
            {
              parts: [
                {
                  text: fullPrompt
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            topP: 0.9,
            maxOutputTokens: 2048
          }
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      const generatedText = response.data.candidates[0]?.content?.parts[0]?.text || '';

      return {
        success: true,
        content: generatedText,
        model: this.model,
        tokensUsed: response.data.usageMetadata
      };
    } catch (error) {
      console.error('Gemini API error:', error.message);
      return {
        success: false,
        error: error.message,
        content: null
      };
    }
  }

  /**
   * Analyze brand mentions in text
   */
  async analyzeBrandMentions(text, brandName) {
    try {
      const prompt = `Analyze the following text and identify mentions of "${brandName}". 
      
Text: "${text}"

Provide:
1. Is the brand mentioned? (yes/no)
2. How many times is it mentioned?
3. In what context is it mentioned?
4. Sentiment (positive/negative/neutral)
5. Key phrases associated with the brand`;

      const result = await this.generateContent(prompt);
      return result;
    } catch (error) {
      console.error('Brand analysis error:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Generate SEO optimization recommendations
   */
  async generateSEORecommendations(brandName, currentAnalysis) {
    try {
      const prompt = `As an SEO expert, provide recommendations to improve the visibility of "${brandName}" in AI-generated responses.

Current Analysis: ${JSON.stringify(currentAnalysis, null, 2)}

Provide specific, actionable recommendations for:
1. Content optimization
2. Keyword strategy
3. Web presence improvements
4. Engagement tactics`;

      const result = await this.generateContent(prompt);
      return result;
    } catch (error) {
      console.error('SEO recommendation error:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default new GeminiService();
