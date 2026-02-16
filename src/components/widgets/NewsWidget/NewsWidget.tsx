// components/NewsWidget/NewsWidget.tsx
import React, { useState } from "react";
import { useNews } from "../../../hooks/useNews";
import "./news.styles.css";

// Категории новостей
const CATEGORIES = [
  { id: "general", name: "Общие", emoji: "📰", color: "#667eea" },
  { id: "technology", name: "Технологии", emoji: "💻", color: "#4CAF50" },
  { id: "business", name: "Бизнес", emoji: "💼", color: "#2196F3" },
  { id: "sports", name: "Спорт", emoji: "⚽", color: "#FF5722" },
  { id: "entertainment", name: "Развлечения", emoji: "🎬", color: "#9C27B0" },
  { id: "health", name: "Здоровье", emoji: "🏥", color: "#00BCD4" },
];

function NewsWidget() {
  const [selectedCategory, setSelectedCategory] = useState("general");
  const { articles, loading, error, refresh } = useNews({
    category: selectedCategory,
    pageSize: 6,
    autoFetch: true,
  });

  // Получаем градиент для текущей категории
  const getCategoryGradient = (categoryId: string): string => {
    const category = CATEGORIES.find((c) => c.id === categoryId);
    const baseColor = category?.color || "#667eea";

    return `linear-gradient(135deg, ${baseColor} 0%, ${adjustColor(baseColor, -30)} 100%)`;
  };

  // Функция для изменения цвета
  const adjustColor = (color: string, amount: number): string => {
    let usePound = false;
    if (color[0] === "#") {
      color = color.slice(1);
      usePound = true;
    }
    const num = parseInt(color, 16);
    let r = (num >> 16) + amount;
    if (r > 255) r = 255;
    else if (r < 0) r = 0;
    let b = ((num >> 8) & 0x00ff) + amount;
    if (b > 255) b = 255;
    else if (b < 0) b = 0;
    let g = (num & 0x0000ff) + amount;
    if (g > 255) g = 255;
    else if (g < 0) g = 0;
    const newColor = g | (b << 8) | (r << 16);
    return (usePound ? "#" : "") + newColor.toString(16).padStart(6, "0");
  };

  // Форматирование даты
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffHours < 1) {
      return "Только что";
    } else if (diffHours < 24) {
      return `${diffHours} ч. назад`;
    } else {
      return date.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "short",
      });
    }
  };

  if (loading) {
    return (
      <div className="News">
        <div className="NewsBox loading">
          <div className="loadingSpinner"></div>
          <p>Загрузка новостей...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="News">
        <div className="NewsBox error">
          <p className="errorText">{error}</p>
          <p className="demoNote">Показываем демо-новости</p>
        </div>
      </div>
    );
  }

  const gradient = getCategoryGradient(selectedCategory);
  const selectedCategoryData = CATEGORIES.find(
    (c) => c.id === selectedCategory,
  );

  return (
    <div className="News">
      <div
        className="NewsBox"
        style={{
          background: gradient,
        }}
      >
        {/* Заголовок с выбором категории */}
        <div className="newsHeader">
          <div className="newsTitleSection">
            <h2 className="newsTitle">Новости</h2>
            <div className="categoryInfo">
              <span className="categoryEmoji">
                {selectedCategoryData?.emoji}
              </span>
              <span className="categoryName">{selectedCategoryData?.name}</span>
            </div>
          </div>

          <div className="categorySelector">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="categorySelect"
            >
              {CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.emoji} {category.name}
                </option>
              ))}
            </select>
            <button
              className="refreshNewsButton"
              onClick={refresh}
              title="Обновить"
            >
              ↻
            </button>
          </div>
        </div>

        {/* Список новостей */}
        <div className="newsList">
          {articles.map((article, index) => (
            <div key={index} className="newsCard">
              <div className="newsImageContainer">
                {article.urlToImage ? (
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    className="newsImage"
                    loading="lazy"
                  />
                ) : (
                  <div className="newsImagePlaceholder">
                    {selectedCategoryData?.emoji}
                  </div>
                )}
                <div className="newsSource">
                  <span className="sourceName">{article.source.name}</span>
                  <span className="newsDate">
                    {formatDate(article.publishedAt)}
                  </span>
                </div>
              </div>

              <div className="newsContent">
                <h3 className="newsCardTitle">{article.title}</h3>
                <p className="newsCardDescription">{article.description}</p>

                {article.author && (
                  <div className="newsAuthor">
                    <span className="authorLabel">Автор:</span>
                    <span className="authorName">{article.author}</span>
                  </div>
                )}

                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="readMoreButton"
                >
                  Читать дальше →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Статистика */}
        <div className="newsStats">
          <div className="statsItem">
            <span className="statsLabel">Всего новостей:</span>
            <span className="statsValue">{articles.length}</span>
          </div>
          <div className="statsItem">
            <span className="statsLabel">Категория:</span>
            <span className="statsValue">{selectedCategoryData?.name}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsWidget;
