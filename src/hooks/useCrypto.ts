// hooks/useCrypto.ts
import { useState, useCallback, useEffect } from "react";
import axios from "axios";

interface UseCryptoOptions {
  coinId?: string;
  vsCurrency?: string;
  autoFetch?: boolean;
  updateInterval?: number; // в миллисекундах
}

interface CryptoData {
  id: string;
  name: string;
  symbol: string;
  currentPrice: number;
  priceChange24h: number;
  priceChangePercentage24h: number;
  marketCap: number;
  image: string;
  lastUpdated: string;
}

interface UseCryptoReturn {
  crypto: CryptoData | null;
  loading: boolean;
  error: string | null;
  fetchCrypto: (coinId?: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useCrypto(options?: UseCryptoOptions): UseCryptoReturn {
  const {
    coinId: defaultCoinId = "bitcoin",
    vsCurrency = "usd",
    autoFetch = true,
    updateInterval = 30000, // 30 секунд
  } = options || {};

  const [crypto, setCrypto] = useState<CryptoData | null>(null);
  const [loading, setLoading] = useState<boolean>(autoFetch);
  const [error, setError] = useState<string | null>(null);

  const fetchCrypto = useCallback(
    async (coinId?: string) => {
      const targetCoinId = coinId ?? defaultCoinId;

      try {
        setLoading(true);
        const response = await axios.get(
          `https://api.coingecko.com/api/v3/coins/${targetCoinId}`,
          {
            params: {
              localization: false,
              tickers: false,
              market_data: true,
              community_data: false,
              developer_data: false,
              sparkline: false,
            },
          },
        );

        const data = response.data;
        const marketData = data.market_data;

        const cryptoData: CryptoData = {
          id: data.id,
          name: data.name,
          symbol: data.symbol.toUpperCase(),
          currentPrice: marketData.current_price[vsCurrency],
          priceChange24h: marketData.price_change_24h,
          priceChangePercentage24h: marketData.price_change_percentage_24h,
          marketCap: marketData.market_cap[vsCurrency],
          image: data.image.small,
          lastUpdated: data.last_updated,
        };

        setCrypto(cryptoData);
        setError(null);
      } catch (error) {
        console.error("Error fetching crypto data:", error);
        setError("Не удалось загрузить данные о криптовалюте");
        setCrypto(null);
      } finally {
        setLoading(false);
      }
    },
    [defaultCoinId, vsCurrency],
  );

  const refresh = useCallback(() => {
    return fetchCrypto();
  }, [fetchCrypto]);

  // Автозагрузка
  useEffect(() => {
    if (autoFetch) {
      fetchCrypto();
    }
  }, [autoFetch, fetchCrypto]);

  // Автообновление по интервалу
  useEffect(() => {
    if (updateInterval <= 0 || !autoFetch) return;

    const interval = setInterval(() => {
      fetchCrypto();
    }, updateInterval);

    return () => clearInterval(interval);
  }, [updateInterval, autoFetch, fetchCrypto]);

  return {
    crypto,
    loading,
    error,
    fetchCrypto,
    refresh,
  };
}

/**
 * Упрощенный хук для нескольких популярных криптовалют
 */
export function usePopularCrypto() {
  const bitcoin = useCrypto({ coinId: "bitcoin", autoFetch: true });
  const ethereum = useCrypto({ coinId: "ethereum", autoFetch: true });
  const solana = useCrypto({ coinId: "solana", autoFetch: true });

  return {
    bitcoin,
    ethereum,
    solana,
  };
}
