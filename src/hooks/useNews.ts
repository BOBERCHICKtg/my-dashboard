// hooks/useNews.ts
import { useState, useCallback, useEffect } from "react";
import axios from "axios";

interface UseNewsOptions {
  country?: string;
  category?: string;
  pageSize?: number;
  autoFetch?: boolean;
}

interface NewsArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  content: string;
}

interface UseNewsReturn {
  articles: NewsArticle[];
  loading: boolean;
  error: string | null;
  fetchNews: (country?: string, category?: string) => Promise<void>;
  refresh: () => Promise<void>;
}

// Демо данные для случая, если API не работает
const DEMO_ARTICLES: NewsArticle[] = [
  {
    source: { id: "tech-crunch", name: "TechCrunch" },
    author: "John Doe",
    title: "Искусственный интеллект меняет мир технологий",
    description:
      "Новейшие разработки в области ИИ обещают революцию в различных отраслях промышленности.",
    url: "https://example.com",
    urlToImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
    publishedAt: "2024-01-15T10:30:00Z",
    content: "Содержание новости о технологиях...",
  },
  {
    source: { id: "bbc-news", name: "BBC News" },
    author: "Jane Smith",
    title: "Климатические изменения: новые данные исследований",
    description:
      "Ученые представили тревожные данные о темпах изменения климата.",
    url: "https://example.com",
    urlToImage:
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=500&h=300&fit=crop",
    publishedAt: "2024-01-14T15:45:00Z",
    content: "Содержание новости о климате...",
  },
  {
    source: { id: "reuters", name: "Reuters" },
    author: "Bob Wilson",
    title: "Финансовые рынки показывают рост",
    description:
      "Мировые фондовые индексы демонстрируют положительную динамику.",
    url: "https://example.com",
    urlToImage:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&h=300&fit=crop",
    publishedAt: "2024-01-13T09:15:00Z",
    content: "Содержание финансовых новостей...",
  },
];

export function useNews(options?: UseNewsOptions): UseNewsReturn {
  const {
    country = "ru",
    category = "general",
    pageSize = 10,
    autoFetch = true,
  } = options || {};

  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState<boolean>(autoFetch);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = useCallback(
    async (customCountry?: string, customCategory?: string) => {
      const targetCountry = customCountry ?? country;
      const targetCategory = customCategory ?? category;

      try {
        setLoading(true);

        // NewsAPI (требует API ключ)
        // const apiKey = 'YOUR_NEWSAPI_KEY'; // Получить на newsapi.org
        // const response = await axios.get(
        //   `https://newsapi.org/v2/top-headlines`,
        //   {
        //     params: {
        //       country: targetCountry,
        //       category: targetCategory,
        //       pageSize,
        //       apiKey
        //     }
        //   }
        // );
        // setArticles(response.data.articles);

        // Для демо используем фиктивные данные
        await new Promise((resolve) => setTimeout(resolve, 500)); // Имитация загрузки
        setArticles(DEMO_ARTICLES);
        setError(null);
      } catch (error) {
        console.error("Error fetching news:", error);
        setError("Не удалось загрузить новости");

        // В случае ошибки используем демо данные
        setArticles(DEMO_ARTICLES);
      } finally {
        setLoading(false);
      }
    },
    [country, category, pageSize],
  );

  const refresh = useCallback(() => {
    return fetchNews();
  }, [fetchNews]);

  useEffect(() => {
    if (autoFetch) {
      fetchNews();
    }
  }, [autoFetch, fetchNews]);

  return {
    articles,
    loading,
    error,
    fetchNews,
    refresh,
  };
}
