import FirecrawlService from './FirecrawlService.js';
import GeminiService from './GeminiService.js';

class GEOAnalysisService {
  /**
   * Perform complete GEO analysis for a brand
   */
  async performAnalysis(brandName, query) {
    try {
      console.log(`🔍 Starting GEO analysis for "${brandName}" with query "${query}"`);

      // Step 1: Get AI response about the brand
      console.log('📝 Generating AI response...');
      const aiResponse = await GeminiService.generateContent(
        query,
        `You are a helpful AI assistant. Provide accurate, relevant information about "${brandName}" if relevant to the query. Be concise and factual.`
      );

      if (!aiResponse.success) {
        throw new Error('Failed to generate AI response');
      }

      // Step 2: Analyze brand mentions in the response
      console.log('🔎 Analyzing brand mentions...');
      const analysis = await GeminiService.analyzeBrandMentions(
        aiResponse.content,
        brandName
      );

      // Step 3: Calculate GEO score
      console.log('📊 Calculating GEO score...');
      const geoScore = this.calculateGEOScore(
        aiResponse.content,
        brandName,
        query
      );

      // Step 4: Generate insights
      console.log('💡 Generating insights...');
      const insights = this.extractInsights(
        aiResponse.content,
        brandName,
        geoScore
      );

      return {
        success: true,
        brandName,
        query,
        aiResponse: aiResponse.content,
        geoScore,
        mentionedInResponse: this.isBrandMentioned(aiResponse.content, brandName),
        analysis,
        insights,
        timestamp: new Date()
      };
    } catch (error) {
      console.error('GEO analysis error:', error.message);
      return {
        success: false,
        error: error.message,
        brandName,
        query
      };
    }
  }

  /**
   * Calculate GEO score (0-100)
   */
  calculateGEOScore(text, brandName, query) {
    let score = 0;

    // 1. Brand mention presence (30 points)
    if (this.isBrandMentioned(text, brandName)) {
      score += 30;

      // Bonus: Multiple mentions
      const mentions = this.countMentions(text, brandName);
      if (mentions > 1) {
        score += Math.min(10, mentions * 2);
      }
    }

    // 2. Position in response (20 points)
    const position = this.getBrandPosition(text, brandName);
    if (position !== -1) {
      const positionScore = Math.max(0, 20 - (position / text.length) * 20);
      score += positionScore;
    }

    // 3. Context relevance (30 points)
    const contextScore = this.evaluateContextRelevance(text, brandName, query);
    score += contextScore;

    // 4. Sentiment analysis (20 points)
    const sentimentScore = this.evaluateSentiment(text, brandName);
    score += sentimentScore;

    return Math.round(Math.min(100, score));
  }

  /**
   * Check if brand is mentioned in text
   */
  isBrandMentioned(text, brandName) {
    const regex = new RegExp(`\\b${brandName}\\b`, 'gi');
    return regex.test(text);
  }

  /**
   * Count brand mentions
   */
  countMentions(text, brandName) {
    const regex = new RegExp(`\\b${brandName}\\b`, 'gi');
    const matches = text.match(regex);
    return matches ? matches.length : 0;
  }

  /**
   * Get brand position in text
   */
  getBrandPosition(text, brandName) {
    const regex = new RegExp(`\\b${brandName}\\b`, 'i');
    const match = text.match(regex);
    return match ? text.indexOf(match[0]) : -1;
  }

  /**
   * Evaluate context relevance (0-30)
   */
  evaluateContextRelevance(text, brandName, query) {
    let score = 15; // Base score

    // Check if brand context matches query intent
    const contextKeywords = query.toLowerCase().split(' ');
    let contextMatches = 0;

    contextKeywords.forEach(keyword => {
      if (keyword.length > 3 && text.toLowerCase().includes(keyword)) {
        contextMatches++;
      }
    });

    score += Math.min(15, contextMatches * 3);
    return Math.min(30, score);
  }

  /**
   * Evaluate sentiment (0-20)
   */
  evaluateSentiment(text, brandName) {
    // Simple sentiment analysis
    const positiveWords = ['excellent', 'great', 'good', 'best', 'leading', 'innovative', 'trusted'];
    const negativeWords = ['poor', 'bad', 'worst', 'failed', 'issues', 'problems', 'concerns'];

    let positiveCount = 0;
    let negativeCount = 0;

    positiveWords.forEach(word => {
      if (text.toLowerCase().includes(word)) positiveCount++;
    });

    negativeWords.forEach(word => {
      if (text.toLowerCase().includes(word)) negativeCount++;
    });

    if (positiveCount > negativeCount) {
      return 15;
    } else if (negativeCount > positiveCount) {
      return 5;
    }
    return 10; // Neutral
  }

  /**
   * Extract insights from analysis
   */
  extractInsights(text, brandName, geoScore) {
    return {
      sentiment: this.determineSentiment(text, brandName),
      keywordMatches: this.extractKeywords(text, brandName),
      recommendations: this.generateRecommendations(geoScore),
      performanceLevel: this.getPerformanceLevel(geoScore),
      mentionFrequency: this.countMentions(text, brandName)
    };
  }

  /**
   * Determine sentiment
   */
  determineSentiment(text, brandName) {
    const positiveWords = ['excellent', 'great', 'good', 'best', 'leading', 'innovative'];
    const negativeWords = ['poor', 'bad', 'worst', 'failed', 'issues', 'problems'];

    let posCount = 0;
    let negCount = 0;

    positiveWords.forEach(w => {
      if (text.toLowerCase().includes(w)) posCount++;
    });

    negativeWords.forEach(w => {
      if (text.toLowerCase().includes(w)) negCount++;
    });

    return posCount > negCount ? 'positive' : negCount > posCount ? 'negative' : 'neutral';
  }

  /**
   * Extract keywords
   */
  extractKeywords(text, brandName) {
    const words = text.toLowerCase().split(/\s+/);
    const keywords = words.filter(w => w.length > 4 && !this.isCommonWord(w));
    return [...new Set(keywords)].slice(0, 5);
  }

  /**
   * Common English words to filter
   */
  isCommonWord(word) {
    const commonWords = ['about', 'after', 'before', 'being', 'because', 'could', 'would', 'should'];
    return commonWords.includes(word);
  }

  /**
   * Generate recommendations based on score
   */
  generateRecommendations(geoScore) {
    const recommendations = [];

    if (geoScore < 30) {
      recommendations.push('Brand visibility in AI responses is low. Increase quality content.');
      recommendations.push('Focus on brand authority building and SEO optimization.');
    } else if (geoScore < 60) {
      recommendations.push('Brand visibility is moderate. Enhance content quality and distribution.');
      recommendations.push('Optimize for long-tail keywords related to your industry.');
    } else if (geoScore < 85) {
      recommendations.push('Brand visibility is good. Maintain content quality and engagement.');
      recommendations.push('Expand into new content categories and formats.');
    } else {
      recommendations.push('Excellent brand visibility in AI responses!');
      recommendations.push('Continue maintaining quality and explore new markets.');
    }

    return recommendations;
  }

  /**
   * Get performance level
   */
  getPerformanceLevel(geoScore) {
    if (geoScore < 30) return 'Poor';
    if (geoScore < 60) return 'Fair';
    if (geoScore < 85) return 'Good';
    return 'Excellent';
  }
}

export default new GEOAnalysisService();
