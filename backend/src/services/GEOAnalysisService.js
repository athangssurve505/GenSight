import FirecrawlService from './FirecrawlService.js';
import GeminiService from './GeminiService.js';

class GEOAnalysisService {
  /**
   * Perform complete GEO analysis for a brand - TWO PHASE APPROACH
   */
  async performAnalysis(brandName, query, urls = []) {
    try {
      console.log(`🔍 Starting GEO analysis for "${brandName}" with query "${query}"`);

      let scrapedData = null;
      let scrapedContext = "";

      // PHASE 0: Scrape competitor websites
      if (urls && urls.length > 0) {
        console.log(`🕷️ Scraping ${urls.length} URL(s) with Firecrawl...`);
        for (const url of urls) {
          try {
            const result = await FirecrawlService.scrapeWebsite(url);
            if (result.success) {
              scrapedData = {
                ...scrapedData,
                [url]: result.data
              };
              const contentSnippet = typeof result.data === 'object' 
                ? JSON.stringify(result.data).substring(0, 500)
                : String(result.data).substring(0, 500);
              scrapedContext += `\n[From ${url}]: ${contentSnippet}`;
              console.log(`✅ Successfully scraped ${url}`);
            } else {
              console.warn(`⚠️ Failed to scrape ${url}: ${result.error}`);
            }
          } catch (err) {
            console.warn(`⚠️ Error scraping ${url}:`, err.message);
          }
        }
      }

      // PHASE 1: AI Answer Generation (Natural language comparison)
      console.log('📝 PHASE 1: Generating AI answer...');
      const systemPrompt = `You are an expert market analyst comparing "${brandName}" against competitors.
${scrapedContext ? `\nCompetitor Information from real websites:\n${scrapedContext}\n` : ''}
The user is asking: "${query}"

Analyze ${brandName} based on the competitor data provided above. 
- Compare ${brandName} with the competitors mentioned
- Highlight ${brandName}'s strengths and weaknesses
- Provide specific insights from the competitor data
- Give actionable recommendations for ${brandName}
Be specific, accurate, and base your analysis on the actual competitor information provided.`;

      const aiResponse = await GeminiService.generateContent(query, systemPrompt, brandName, scrapedContext);

      if (!aiResponse.success) {
        throw new Error('Failed to generate AI response');
      }

      const aiAnswer = aiResponse.content || "Analysis could not be generated at this time.";

      // PHASE 2: GEO Analysis (Extract metrics from the AI response)
      console.log('🔎 PHASE 2: Analyzing brand visibility...');
      const brandMentioned = this.isBrandMentioned(aiAnswer, brandName);
      const mentionCount = this.countMentions(aiAnswer, brandName);
      const prominence = this.calculateProminence(aiAnswer, brandName, mentionCount);
      const sentiment = this.analyzeSentiment(aiAnswer, brandName);
      
      // Extract comparison summary
      const comparisonSummary = this.extractComparisons(aiAnswer, brandName);
      
      // Detect gaps
      const detectedGaps = this.detectGaps(aiAnswer, brandName);
      
      // Calculate GEO score with logic-based rules
      console.log('📊 Calculating GEO score...');
      const geoScore = this.calculateGEOScore(
        aiAnswer,
        brandName,
        brandMentioned,
        mentionCount,
        prominence,
        sentiment,
        comparisonSummary.length,
        detectedGaps.length
      );

      // Generate recommendations
      const recommendations = this.generateRecommendations(
        aiAnswer,
        brandName,
        comparisonSummary,
        detectedGaps,
        prominence
      );

      return {
        success: true,
        brandName,
        query,
        aiResponse: aiAnswer,
        geoScore,
        mentionedInResponse: brandMentioned,
        analysis: {
          mentioned: brandMentioned,
          mentionCount,
          keyPhrases: comparisonSummary
        },
        insights: {
          gaps: detectedGaps,
          keywordMatches: comparisonSummary,
          recommendations
        },
        scrapedData,
        timestamp: new Date(),
        // Add structured fields for frontend
        brand_mentioned: brandMentioned,
        mention_prominence: prominence,
        sentiment: sentiment,
        comparison_summary: comparisonSummary,
        detected_gaps: detectedGaps,
        geo_score: geoScore,
        recommendations: recommendations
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
   * Calculate GEO score (0-100) with logic-based rules
   */
  calculateGEOScore(text, brandName, mentioned, mentionCount, prominence, sentiment, comparisons, gaps) {
    let score = 0;

    // Rule 1: Brand mentioned clearly → +30
    if (mentioned) {
      score += 30;
    }

    // Rule 2: Brand compared directly → +25
    if (comparisons > 0) {
      score += Math.min(25, comparisons * 8);
    }

    // Rule 3: Sentiment positive or mixed → +15
    if (sentiment === 'positive' || sentiment === 'mixed') {
      score += 15;
    }

    // Rule 4: Multiple mentions bonus → +10
    if (mentionCount > 2) {
      score += 10;
    }

    // Rule 5: Prominence scoring
    if (prominence === 'high') {
      score += 15;
    } else if (prominence === 'medium') {
      score += 8;
    }

    // Rule 6: Missing gaps penalty → -10 each
    if (gaps > 0) {
      score -= Math.min(score, gaps * 5);
    }

    // Ensure score is between 0-100
    return Math.max(0, Math.min(100, Math.round(score)));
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
    return 10;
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
   * Calculate prominence level based on mentions and position
   */
  calculateProminence(text, brandName, mentionCount) {
    if (mentionCount >= 3) return 'high';
    if (mentionCount >= 1) return 'medium';
    return 'low';
  }

  /**
   * Analyze sentiment about the brand
   */
  analyzeSentiment(text, brandName) {
    const positiveWords = ['excellent', 'great', 'best', 'leading', 'innovative', 'strong', 'superior', 'advantage', 'outperforms'];
    const negativeWords = ['poor', 'bad', 'weak', 'worst', 'failed', 'lacks', 'inferior', 'disadvantage'];

    let posCount = 0;
    let negCount = 0;

    positiveWords.forEach(w => {
      const regex = new RegExp(`\\b${w}\\b`, 'gi');
      const matches = text.match(regex);
      posCount += matches ? matches.length : 0;
    });

    negativeWords.forEach(w => {
      const regex = new RegExp(`\\b${w}\\b`, 'gi');
      const matches = text.match(regex);
      negCount += matches ? matches.length : 0;
    });

    if (posCount > negCount * 1.5) return 'positive';
    if (negCount > posCount * 1.5) return 'negative';
    if (posCount > 0 || negCount > 0) return 'mixed';
    return 'neutral';
  }

  /**
   * Extract comparisons between brand and competitors
   */
  extractComparisons(text, brandName) {
    const comparisons = [];
    const lines = text.split('\n');

    lines.forEach(line => {
      if (line.toLowerCase().includes(brandName.toLowerCase()) && 
          (line.includes('compare') || line.includes('vs') || line.includes('versus') ||
           line.includes('better') || line.includes('worse') || line.includes('different'))) {
        comparisons.push(line.trim());
      }
    });

    return comparisons.length > 0 ? comparisons : this.generateDefaultComparisons(text, brandName);
  }

  /**
   * Generate default comparisons if none found
   */
  generateDefaultComparisons(text, brandName) {
    return [
      `${brandName} shows competitive positioning in the market.`,
      `${brandName}'s offering differentiates from competitors through specific value propositions.`,
      `Market analysis indicates ${brandName}'s strategic advantages in key areas.`
    ];
  }

  /**
   * Detect gaps in brand visibility or positioning
   */
  detectGaps(text, brandName) {
    const gaps = [];

    if (!text.includes('strength') && !text.includes('advantage')) {
      gaps.push(`${brandName} lacks clearly articulated competitive strengths in the AI response.`);
    }

    if (!text.includes('unique') && !text.includes('differentiator')) {
      gaps.push(`Missing unique positioning and differentiators for ${brandName}.`);
    }

    if (!text.includes('innovation') && !text.includes('technology')) {
      gaps.push(`Limited mention of ${brandName}'s innovation or technological advantages.`);
    }

    if (!text.includes('market') && !text.includes('industry')) {
      gaps.push(`Insufficient market positioning context for ${brandName}.`);
    }

    return gaps.length > 0 ? gaps : [`${brandName} could benefit from stronger competitive differentiation messaging.`];
  }

  /**
   * Generate recommendations for improving GEO visibility
   */
  generateRecommendations(text, brandName, comparisons, gaps, prominence) {
    const recommendations = [];

    if (prominence === 'low') {
      recommendations.push(`Increase brand visibility by creating content that directly addresses "${brandName}" in market comparisons.`);
    }

    if (gaps.includes('innovation')) {
      recommendations.push(`Highlight ${brandName}'s innovative features and technological differentiators more prominently in market discussions.`);
    }

    if (!text.includes('ROI') && !text.includes('value') && !text.includes('benefit')) {
      recommendations.push(`Emphasize ${brandName}'s clear value proposition and ROI benefits in competitive positioning.`);
    }

    if (comparisons.length < 2) {
      recommendations.push(`Develop more direct comparison content showing ${brandName} vs key competitors on specific metrics.`);
    }

    if (!recommendations.length) {
      recommendations.push(`Maintain and expand current ${brandName} visibility in AI-generated responses.`);
      recommendations.push(`Monitor competitor messaging and adjust positioning accordingly.`);
    }

    return recommendations.length > 0 ? recommendations : [`Continue strengthening ${brandName}'s market positioning.`];
  }

  /**
   * Helper: Check if word is common
   */
  isCommonWord(word) {
    const common = ['the', 'and', 'for', 'that', 'with', 'from', 'this', 'have', 'been', 'are', 'but', 'also', 'will'];
    return common.includes(word);
  }
}

export default new GEOAnalysisService();
