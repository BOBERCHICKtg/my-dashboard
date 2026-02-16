// components/CryptoWidget/CryptoWidget.tsx
import React, { useState, useEffect } from "react";
import { useCrypto } from "../../../hooks/useCrypto";
import "./crypto.styles.css";

// Популярные криптовалюты для выбора
const CRYPTO_OPTIONS = [
  { id: "bitcoin", name: "Bitcoin", symbol: "BTC", color: "#F7931A" },
  { id: "ethereum", name: "Ethereum", symbol: "ETH", color: "#627EEA" },
  { id: "solana", name: "Solana", symbol: "SOL", color: "#00FFA3" },
  { id: "cardano", name: "Cardano", symbol: "ADA", color: "#0033AD" },
  { id: "ripple", name: "XRP", symbol: "XRP", color: "#00AAE4" },
  { id: "dogecoin", name: "Dogecoin", symbol: "DOGE", color: "#C2A633" },
];

function CryptoWidget() {
  const [selectedCrypto, setSelectedCrypto] = useState("bitcoin");
  const { crypto, loading, error, refresh } = useCrypto({
    coinId: selectedCrypto,
    autoFetch: true,
    updateInterval: 60000,
  });

  // Фон градиент в зависимости от крипты
  const getCryptoGradient = (symbol: string = "BTC"): string => {
    const gradients: Record<string, string> = {
      BTC: "linear-gradient(135deg, #F7931A 0%, #FFD700 100%)",
      ETH: "linear-gradient(135deg, #627EEA 0%, #8A2BE2 100%)",
      SOL: "linear-gradient(135deg, #00FFA3 0%, #00BFFF 100%)",
      ADA: "linear-gradient(135deg, #0033AD 0%, #6699FF 100%)",
      XRP: "linear-gradient(135deg, #00AAE4 0%, #2AFADF 100%)",
      DOGE: "linear-gradient(135deg, #C2A633 0%, #FFD700 100%)",
    };

    return (
      gradients[symbol] || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    );
  };

  // Форматирование чисел
  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: value < 1 ? 4 : 2,
      maximumFractionDigits: value < 1 ? 4 : 2,
    }).format(value);
  };

  const formatPercentage = (value: number): string => {
    return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
  };

  const formatMarketCap = (value: number): string => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toFixed(2)}`;
  };

  if (loading) {
    return (
      <div className="crypto">
        <div className="cryptoBox loading">
          <p>Загрузка данных...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="crypto">
        <div className="cryptoBox error">
          <p className="errorText">{error}</p>
          <button className="retryButton" onClick={refresh}>
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  if (!crypto) {
    return (
      <div className="crypto">
        <div className="cryptoBox">
          <p>Нет данных о криптовалюте</p>
        </div>
      </div>
    );
  }

  const gradient = getCryptoGradient(crypto.symbol);
  const isPositive = crypto.priceChangePercentage24h >= 0;

  return (
    <div className="crypto">
      <div
        className="cryptoBox"
        style={{
          background: gradient,
        }}
      >
        {/* Заголовок с выбором крипты */}
        <div className="cryptoHeader">
          <div className="cryptoSelector">
            <select
              value={selectedCrypto}
              onChange={(e) => setSelectedCrypto(e.target.value)}
              className="cryptoSelect"
            >
              {CRYPTO_OPTIONS.map((coin) => (
                <option key={coin.id} value={coin.id}>
                  {coin.name} ({coin.symbol})
                </option>
              ))}
            </select>
          </div>
          <div className="cryptoInfo">
            <img src={crypto.image} alt={crypto.name} className="cryptoIcon" />
            <span className="cryptoName">{crypto.name}</span>
            <span className="cryptoSymbol">{crypto.symbol}</span>
          </div>
        </div>

        {/* Основная информация о цене */}
        <div className="cryptoMain">
          <p className="cryptoPrice">
            <strong>{formatCurrency(crypto.currentPrice)}</strong>
          </p>
          <div
            className={`cryptoChange ${isPositive ? "positive" : "negative"}`}
          >
            <span className="changeValue">
              {formatPercentage(crypto.priceChangePercentage24h)}
            </span>
            <span className="change24h">
              ({formatCurrency(Math.abs(crypto.priceChange24h))})
            </span>
          </div>
        </div>

        {/* Дополнительная информация */}
        <div className="cryptoDetails">
          <div className="cryptoStat">
            <span className="statLabel">Рыночная капитализация:</span>
            <span className="statValue">
              {formatMarketCap(crypto.marketCap)}
            </span>
          </div>
          <div className="cryptoUpdate">
            <span className="updateLabel">Обновлено:</span>
            <span className="updateTime">
              {new Date(crypto.lastUpdated).toLocaleTimeString("ru-RU", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CryptoWidget;
