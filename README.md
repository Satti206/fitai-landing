# FitAI — Лендинг AI Workout Generator

**🌐 Live:** [ai-workout-landing.vercel.app](https://ai-workout-landing.vercel.app)

Лендинг-страница для iOS-приложения **FitAI** — персонального тренера на базе GPT-4o, который генерирует тренировочный план за ~22 секунды с учётом твоих целей, уровня, биометрики и ограничений.

---

## Стек технологий

| Инструмент | Версия | Назначение |
|---|---|---|
| React | 19 | UI-фреймворк |
| TypeScript | 6 | Типизация |
| Vite | 8 | Сборщик |
| Tailwind CSS | 3 | Стилизация |
| Framer Motion | 12 | Анимации |
| lucide-react | — | Иконки |
| react-intersection-observer | 10 | Триггер анимаций при скролле |

---

## Структура проекта

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Навбар с blur при скролле, бургер-меню
│   │   └── Footer.tsx          # Футер с ссылками
│   ├── sections/
│   │   ├── Hero.tsx            # Главный экран с iPhone-мокапом
│   │   ├── Stats.tsx           # 4 анимированные цифры
│   │   ├── Features.tsx        # 6 карточек с возможностями
│   │   ├── HowItWorks.tsx      # 4 шага онбординга
│   │   ├── Biometrics.tsx      # Секция биометрики с графиком
│   │   ├── AppScreens.tsx      # 4 экрана приложения с parallax
│   │   ├── Testimonials.tsx    # 3 отзыва пользователей
│   │   ├── Faq.tsx             # FAQ-аккордеон (5 вопросов)
│   │   └── CtaBanner.tsx       # Финальный CTA-баннер
│   └── ui/
│       ├── Button.tsx          # Кнопка (primary / ghost)
│       ├── Badge.tsx           # Маленький бейдж-пилюля
│       ├── AnimatedCounter.tsx # Count-up при появлении
│       └── FaqAccordion.tsx    # Аккордеон с анимацией высоты
├── data/
│   ├── features.ts             # 6 фич с иконками
│   ├── steps.ts                # 4 шага How It Works
│   ├── stats.ts                # 4 числовые метрики
│   ├── testimonials.ts         # 3 отзыва
│   └── faq.ts                  # 5 вопросов и ответов
├── hooks/
│   ├── useScrolled.ts          # Определяет скролл > threshold
│   └── useCounter.ts           # Анимирует число 0 → target
├── types/
│   └── index.ts                # Shared TypeScript-интерфейсы
├── App.tsx                     # Корневой компонент
├── main.tsx                    # Точка входа
└── index.css                   # Tailwind + глобальные стили
```

---

## Секции страницы

1. **Navbar** — логотип, навигация, кнопки "Войти" и "Скачать"; при скролле появляется backdrop-blur; на мобиле — бургер-меню с анимацией
2. **Hero** — badge "Powered by GPT-4o", заголовок со stagger-анимацией, CTA-кнопки, iPhone-мокап с интерактивным UI
3. **Stats** — 4 анимированных счётчика (800+, 90%, 4 шага, ~22 сек)
4. **Features** — 6 карточек в сетке 3×2: AI-генерация, видео, биометрика, детский режим, история, валидация
5. **How It Works** — 4 шага с соединительной линией; горизонтально на десктопе, вертикально на мобиле
6. **Biometrics** — двухколоночная секция с графиком ЧСС/сна/активности и рекомендацией AI
7. **App Screens** — 4 экрана (онбординг, генерация, план, профиль) с parallax при скролле
8. **Testimonials** — 3 отзыва; горизонтальный скролл на мобиле
9. **FAQ** — 5 вопросов в аккордеоне с плавной анимацией высоты
10. **CTA Banner** — финальный блок с кнопкой скачивания
11. **Footer** — логотип, описание, ссылки, копирайт

---

## Анимации

| Элемент | Техника |
|---|---|
| Hero-заголовок | `staggerChildren` при загрузке |
| Секции | `whileInView` + `viewport: { once: true }` |
| Счётчики | `useCounter` hook + `requestAnimationFrame` |
| Feature-карточки | Stagger 0.1s + `whileHover: { y: -4 }` |
| Шаги How It Works | Последовательный `delay` по индексу |
| App Screens | `useScroll` + `useTransform` (parallax) |
| Navbar | `useScrolled` → backdrop-blur класс |
| Кнопки | `whileHover: { scale: 1.03 }` |
| FAQ | `AnimatePresence` + `height: 0 → auto` |

---

## Запуск локально

```bash
# Установка зависимостей
npm install

# Режим разработки
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр сборки
npm run preview
```

Откройте [http://localhost:5173](http://localhost:5173) в браузере.

---

## Деплой

Проект задеплоен на Vercel с автоматическим деплоем при каждом пуше в ветку `main`.

🔗 [https://finance-tracker-landing.vercel.app](https://finance-tracker-landing.vercel.app)

```bash
# Установи Vercel CLI
npm i -g vercel

# Деплой
vercel --prod
```

---

## Требования к окружению

- Node.js ≥ 18
- npm ≥ 9

---

## Лицензия

MIT
