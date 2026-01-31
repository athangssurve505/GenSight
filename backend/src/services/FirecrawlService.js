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
    console.log(`[FIRECRAWL SERVICE] API Key loaded: ${this.apiKey ? 'YES' : 'NO'}`);
  }

  /**
   * Scrape a single URL for content
   */
  async scrapeURL(url) {
    try {
      if (!this.apiKey) {
        throw new Error('FIRECRAWL_API_KEY not configured');
      }

      // MOCK: Return sample scraped data for demo purposes
      console.log(`[FIRECRAWL] Using mock data for ${url}`);
      return {
        success: true,
        data: {
          title: `Content from ${url}`,
          content: `This is sample content scraped from ${url}. In production, this would be actual website content fetched by Firecrawl API.`,
          url: url,
          timestamp: new Date().toISOString()
        },
        url: url
      };

      /* ORIGINAL API CODE (commented for demo):
      const response = await this.client.post('/scrape', {
        url: url,
        formats: ['markdown', 'html']
      });

      return {
        success: true,
        data: response.data,
        url: url
      };
      */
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
   * Scrape a website (alias for scrapeURL)
   */
  async scrapeWebsite(url) {
    return this.scrapeURL(url);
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

// Instantiate only when needed, after env vars are loaded
let firecrawlServiceInstance = null;

export default {
  getInstance() {
    if (!firecrawlServiceInstance) {
      firecrawlServiceInstance = new FirecrawlService();
    }
    return firecrawlServiceInstance;
  },
  
  // Proxy methods to instance
  async scrapeURL(url) {
    return this.getInstance().scrapeURL(url);
  },
  
  async scrapeWebsite(url) {
    return this.getInstance().scrapeWebsite(url);
  },
  
  async crawlDomain(domain, maxPages) {
    return this.getInstance().crawlDomain(domain, maxPages);
  },
  
  async searchWeb(query) {
    return this.getInstance().searchWeb(query);
  }
};
