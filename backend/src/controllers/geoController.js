import Analysis from '../models/Analysis.js';
import GEOAnalysisService from '../services/GEOAnalysisService.js';

/**
 * Create new GEO analysis
 */
export const createAnalysis = async (req, res, next) => {
  try {
    const { brandName, query, urls } = req.body;

    // Validation
    if (!brandName || !query) {
      return res.status(400).json({ error: 'Brand name and query are required' });
    }

    if (brandName.trim().length < 2) {
      return res.status(400).json({ error: 'Brand name must be at least 2 characters' });
    }

    if (query.trim().length < 5) {
      return res.status(400).json({ error: 'Query must be at least 5 characters' });
    }

    // Perform GEO analysis (with URLs if provided)
    const analysisResult = await GEOAnalysisService.performAnalysis(
      brandName.trim(),
      query.trim(),
      urls && urls.length > 0 ? urls.filter(u => u.trim()) : []
    );

    if (!analysisResult.success) {
      return res.status(500).json({ 
        error: 'Failed to perform analysis',
        details: analysisResult.error 
      });
    }

    // Save analysis to database
    const analysis = new Analysis({
      userId: req.userId,
      brandName: analysisResult.brandName,
      query: analysisResult.query,
      geminiResponse: analysisResult.aiResponse,
      geoScore: analysisResult.geoScore,
      mentionedInResponse: analysisResult.mentionedInResponse,
      insights: analysisResult.insights,
      scrapedData: analysisResult.scrapedData || null
    });

    await analysis.save();

    res.status(201).json({
      message: 'Analysis completed successfully',
      analysis: {
        id: analysis._id,
        ai_answer: analysisResult.aiResponse || analysis.geminiResponse,
        brand_mentioned: analysisResult.brand_mentioned !== undefined ? analysisResult.brand_mentioned : analysis.mentionedInResponse,
        mention_prominence: analysisResult.mention_prominence || (analysisResult.brand_mentioned ? 'high' : 'none'),
        sentiment: analysisResult.sentiment || 'neutral',
        key_reasons: analysisResult.comparison_summary || analysisResult.analysis?.keyPhrases || [],
        detected_gaps: analysisResult.detected_gaps || analysisResult.insights?.gaps || [],
        geo_score: analysisResult.geo_score !== undefined ? Math.round(analysisResult.geo_score) : Math.round(analysis.geoScore),
        recommendations: analysisResult.recommendations || analysisResult.insights?.recommendations || [],
        scraped_data: analysisResult.scrapedData || null,
        brandName: analysis.brandName,
        query: analysis.query,
        createdAt: analysis.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all analyses for user
 */
export const getUserAnalyses = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, brandName } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build filter
    const filter = { userId: req.userId };
    if (brandName) {
      filter.brandName = new RegExp(brandName, 'i');
    }

    // Get total count
    const total = await Analysis.countDocuments(filter);

    // Get analyses
    const analyses = await Analysis.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      analyses,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single analysis
 */
export const getAnalysis = async (req, res, next) => {
  try {
    const { id } = req.params;

    const analysis = await Analysis.findOne({
      _id: id,
      userId: req.userId
    });

    if (!analysis) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    res.status(200).json({ analysis });
  } catch (error) {
    next(error);
  }
};

/**
 * Get statistics for user
 */
export const getStatistics = async (req, res, next) => {
  try {
    const analyses = await Analysis.find({ userId: req.userId });

    const stats = {
      totalAnalyses: analyses.length,
      averageGeoScore: analyses.length > 0 
        ? Math.round(analyses.reduce((sum, a) => sum + a.geoScore, 0) / analyses.length)
        : 0,
      brandsMentioned: analyses.filter(a => a.mentionedInResponse).length,
      topPerformers: analyses
        .sort((a, b) => b.geoScore - a.geoScore)
        .slice(0, 5)
        .map(a => ({
          brandName: a.brandName,
          geoScore: a.geoScore,
          createdAt: a.createdAt
        }))
    };

    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete analysis
 */
export const deleteAnalysis = async (req, res, next) => {
  try {
    const { id } = req.params;

    const analysis = await Analysis.findOneAndDelete({
      _id: id,
      userId: req.userId
    });

    if (!analysis) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    res.status(200).json({ message: 'Analysis deleted successfully' });
  } catch (error) {
    next(error);
  }
};
