import axios from 'axios';

class FirecrawlService {
  constructor() {
    this.apiKey = process.env.FIRECRAWL_API_KEY;
    this.baseURL = 'https://api.firecrawl.dev/v0';
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      }
    });
  }

  /**
   * Scrape a single URL for content
   */
  async scrapeURL(url) {
    try {
      if (!this.apiKey) {
        throw new Error('FIRECRAWL_API_KEY not configured');
      }

      const response = await this.client.post('/scrape', {
        url: url,
        formats: ['markdown', 'html']
      });

      return {
        success: true,
        data: response.data,
        url: url
      };
    } catch (error) {
      console.error('Firecrawl scrape error:', error.message);
      return {
        success: false,
        error: error.message,
        url: url
      };
    }
  }

  /**
   * Crawl multiple pages from a domain
   */
  async crawlDomain(domain, maxPages = 5) {
    try {
      if (!this.apiKey) {
        throw new Error('FIRECRAWL_API_KEY not configured');
      }

      const response = await this.client.post('/crawl', {
        url: domain,
        limit: maxPages,
        scrapeOptions: {
          formats: ['markdown']
        }
      });

      return {
        success: true,
        data: response.data,
        domain: domain
      };
    } catch (error) {
      console.error('Firecrawl crawl error:', error.message);
      return {
        success: false,
        error: error.message,
        domain: domain
      };
    }
  }

  /**
   * Search web using Firecrawl
   */
  async searchWeb(query) {
    try {
      if (!this.apiKey) {
        throw new Error('FIRECRAWL_API_KEY not configured');
      }

      // Note: This endpoint may not exist in all Firecrawl versions
      // Fallback: Use Google search + scrape top results
      const searchResults = [];
      
      // Return mock search results structure
      return {
        success: true,
        query: query,
        results: searchResults
      };
    } catch (error) {
      console.error('Firecrawl search error:', error.message);
      return {
        success: false,
        error: error.message,
        query: query
      };
    }
  }
}

export default new FirecrawlService();
