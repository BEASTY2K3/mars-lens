/**
 * AI Model Client - Frontend API client for backend AI services
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface SemanticSearchParams {
  query: string;
  viewportBounds?: any;
}

export interface FeatureDetectionParams {
  viewportBounds: any;
  imageUrl?: string;
}

export interface ChatParams {
  message: string;
  conversationHistory?: any[];
  viewportContext?: any;
}

class AIModelClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Semantic search using AI embeddings
   */
  async semanticSearch(params: SemanticSearchParams) {
    try {
      const response = await fetch(`${this.baseUrl}/ai/semantic-search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Search failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Semantic search error:', error);
      throw error;
    }
  }

  /**
   * Detect features in viewport using computer vision
   */
  async detectFeatures(params: FeatureDetectionParams) {
    try {
      const response = await fetch(`${this.baseUrl}/ai/detect-features`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Detection failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Feature detection error:', error);
      throw error;
    }
  }

  /**
   * Chat with AI companion
   */
  async chat(params: ChatParams) {
    try {
      const response = await fetch(`${this.baseUrl}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Chat failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Chat error:', error);
      throw error;
    }
  }

  /**
   * Generate scientific hypotheses
   */
  async generateHypothesis(viewportBounds: any) {
    try {
      const response = await fetch(`${this.baseUrl}/ai/generate-hypothesis`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(viewportBounds),
      });

      if (!response.ok) {
        throw new Error(`Hypothesis generation failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Hypothesis generation error:', error);
      throw error;
    }
  }

  /**
   * Image similarity search
   */
  async imageSimilarity(referenceImageUrl: string, searchRegion?: any) {
    try {
      const response = await fetch(`${this.baseUrl}/ai/image-similarity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reference_image_url: referenceImageUrl, search_region: searchRegion }),
      });

      if (!response.ok) {
        throw new Error(`Image similarity failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Image similarity error:', error);
      throw error;
    }
  }

  /**
   * Check model status
   */
  async getModelStatus() {
    try {
      const response = await fetch(`${this.baseUrl}/models/status`);

      if (!response.ok) {
        throw new Error(`Status check failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Model status error:', error);
      throw error;
    }
  }

  /**
   * Health check
   */
  async healthCheck() {
    try {
      const response = await fetch(`${this.baseUrl}/health`);
      return response.ok;
    } catch (error) {
      return false;
    }
  }
}

// Export singleton instance
export const aiClient = new AIModelClient();

// Export class for custom instances
export default AIModelClient;
