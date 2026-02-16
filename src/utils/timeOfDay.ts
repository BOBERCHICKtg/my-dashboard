/**
 * Возвращает градиент в зависимости от времени суток
 */
export function getTimeOfDayGradient(): string {
  const hour = new Date().getHours();

  // Утро: 5-10
  if (hour >= 5 && hour < 10) {
    return "linear-gradient(135deg, #FF9A9E 0%, #FAD0C4 100%)"; // Мягкий розово-персиковый
  }

  // День: 10-18
  if (hour >= 10 && hour < 18) {
    return "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)"; // Небесно-голубой
  }

  // Вечер: 18-23
  if (hour >= 18 && hour < 23) {
    return "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"; // Фиолетово-синий
  }

  // Ночь: 23-5
  return "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)"; // Темно-синий
}

/**
 * Альтернативные градиенты
 */
export function getVividTimeOfDayGradient(): string {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 10) {
    return "linear-gradient(45deg, #FFD86F, #FC6262)"; // Яркий оранжево-красный
  }

  if (hour >= 10 && hour < 18) {
    return "linear-gradient(45deg, #36D1DC, #5B86E5)"; // Яркий сине-бирюзовый
  }

  if (hour >= 18 && hour < 23) {
    return "linear-gradient(45deg, #8E2DE2, #4A00E0)"; // Яркий фиолетовый
  }

  return "linear-gradient(45deg, #232526, #414345)"; // Темный графитовый
}

/**
 * Пастельные градиенты
 */
export function getPastelTimeOfDayGradient(): string {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 10) {
    return "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)"; // Пастельный оранжевый
  }

  if (hour >= 10 && hour < 18) {
    return "linear-gradient(135deg, #a3bded 0%, #6991c7 100%)"; // Пастельный синий
  }

  if (hour >= 18 && hour < 23) {
    return "linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)"; // Пастельный фиолетовый
  }

  return "linear-gradient(135deg, #9890e3 0%, #b1f4cf 100%)"; // Пастельный сине-зеленый
}
