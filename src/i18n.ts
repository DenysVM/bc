import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

type SupportedLanguage = 'ru' | 'uk' | 'pl' | 'en'

const RESOURCES = {
  ru: {
    translation: {
      name_full: 'Денис Муратов',
      name_initials: 'ДМ',
      hero_heading: 'Денис Муратов',
      hero_role: 'Фулстек-разработчик',
      hero_sub: 'Frontend & Backend: React, Chakra UI, Node.js, Express.js, MongoDB/Mongoose, JWT, Axios, Nodemailer/SparkPost, Handlebars.',
      contacts_header: 'Контакты',
      contact_email_cta: 'Написать на email',
      contact_phone_cta: 'Позвонить',
      contact_linkedin_cta: 'LinkedIn',
      messengers_header: 'Мессенджеры',
      messenger_telegram_cta: 'Написать в Telegram',
      github_cta: 'GitHub',
      made_by: 'Сделано {{name}}',
      services_header: 'Услуги',
      services_intro: 'Помогаю запускать и развивать цифровые продукты: подключаюсь на этапе идеи, масштабирования или поддержки.',
      services_item_build: 'Разработка и запуск веб-продуктов: лендинги, SPA, SSR, административные панели.',
      services_item_support: 'Техническая поддержка и SLA: мониторинг, фиксы, консультации команды.',
      services_item_extend: 'Модернизация: внедрение новых фич, рефакторинг, оптимизация производительности.',
      services_item_integration: 'Интеграции и автоматизация: платежи, CRM, сервисные API, email и webhooks.',
      services_item_audit: 'Аудит и оптимизация: Lighthouse, безопасность, DX, контроль метрик.',
      projects_header: 'Недавние проекты',
      projects_intro: 'Актуальные работы: один full-stack продукт и два лендинга для промо.',
      project_bakery_name: 'Bakery Pet',
      project_bakery_description: 'Full-stack e-commerce: React + Chakra UI, Node.js/Express, MongoDB/Mongoose и JWT.',
      project_cafe_name: 'Cafe Julia',
      project_cafe_description: 'Лендинг с меню и формой брони на Chakra UI.',
      project_elevator_name: 'Elevator Landing',
      project_elevator_description: 'Промо-лендинг сервиса обслуживания лифтов.',
      project_type_fullstack: 'Full-stack',
      project_type_landing: 'Landing',
      project_action_view: 'Открыть проект',
      toggle_theme: 'Переключить тему'
    }
  },
  uk: {
    translation: {
      name_full: 'Денис Муратов',
      name_initials: 'ДМ',
      hero_heading: 'Денис Муратов',
      hero_role: 'Фулстек-розробник',
      hero_sub: 'Frontend & Backend: React, Chakra UI, Node.js, Express.js, MongoDB/Mongoose, JWT, Axios, Nodemailer/SparkPost, Handlebars.',
      contacts_header: 'Контакти',
      contact_email_cta: 'Написати на email',
      contact_phone_cta: 'Подзвонити',
      contact_linkedin_cta: 'LinkedIn',
      messengers_header: 'Месенджери',
      messenger_telegram_cta: 'Написати в Telegram',
      github_cta: 'GitHub',
      made_by: 'Зроблено {{name}}',
      services_header: 'Послуги',
      services_intro: 'Допомагаю запускати й розвивати цифрові продукти: підключаюсь на етапі ідеї, масштабування або підтримки.',
      services_item_build: 'Розробка та запуск веб-продуктів: лендинги, SPA, SSR, адмін-панелі.',
      services_item_support: 'Технічна підтримка та SLA: моніторинг, фікси, консультації команди.',
      services_item_extend: 'Модернізація: впровадження нових фіч, рефакторинг, оптимізація продуктивності.',
      services_item_integration: 'Інтеграції та автоматизація: платежі, CRM, сервісні API, email та webhooks.',
      services_item_audit: 'Аудит і оптимізація: Lighthouse, безпека, DX, контроль метрик.',
      projects_header: 'Останні проєкти',
      projects_intro: 'Актуальні роботи: один full-stack продукт і два лендинги для промо.',
      project_bakery_name: 'Bakery Pet',
      project_bakery_description: 'Full-stack e-commerce: React + Chakra UI, Node.js/Express, MongoDB/Mongoose і JWT.',
      project_cafe_name: 'Cafe Julia',
      project_cafe_description: 'Лендінг з меню та формою бронювання на Chakra UI.',
      project_elevator_name: 'Elevator Landing',
      project_elevator_description: 'Промо-лендінг сервісу обслуговування ліфтів.',
      project_type_fullstack: 'Full-stack',
      project_type_landing: 'Landing',
      project_action_view: 'Відкрити проєкт',
      toggle_theme: 'Змінити тему'
    }
  },
  pl: {
    translation: {
      name_full: 'Denys Muratov',
      name_initials: 'DM',
      hero_heading: 'Denys Muratov',
      hero_role: 'Full-stack developer',
      hero_sub: 'Frontend i Backend: React, Chakra UI, Node.js, Express.js, MongoDB/Mongoose, JWT, Axios, Nodemailer/SparkPost, Handlebars.',
      contacts_header: 'Kontakt',
      contact_email_cta: 'Napisz e-mail',
      contact_phone_cta: 'Zadzwoń',
      contact_linkedin_cta: 'LinkedIn',
      messengers_header: 'Komunikatory',
      messenger_telegram_cta: 'Napisz na Telegramie',
      github_cta: 'GitHub',
      made_by: 'Wykonane przez {{name}}',
      services_header: 'Usługi',
      services_intro: 'Wspieram rozwój produktów cyfrowych: od koncepcji, przez skalowanie, po stałe utrzymanie.',
      services_item_build: 'Tworzenie i wdrażanie aplikacji webowych: landing page, SPA, SSR, panele administracyjne.',
      services_item_support: 'Utrzymanie i SLA: monitoring, szybkie poprawki, wsparcie zespołu.',
      services_item_extend: 'Modernizacja: nowe funkcje, refaktoryzacja, optymalizacja wydajności.',
      services_item_integration: 'Integracje i automatyzacje: płatności, CRM, serwisy API, e-mail i webhooks.',
      services_item_audit: 'Audyt i optymalizacja: Lighthouse, bezpieczeństwo, doświadczenie deweloperów.',
      projects_header: 'Ostatnie projekty',
      projects_intro: 'Najnowsze realizacje: jeden projekt full-stack i dwa landing page’e marketingowe.',
      project_bakery_name: 'Bakery Pet',
      project_bakery_description: 'Full-stack e-commerce: React + Chakra UI, Node.js/Express, MongoDB/Mongoose i JWT.',
      project_cafe_name: 'Cafe Julia',
      project_cafe_description: 'Landing page z menu i formularzem rezerwacji w Chakra UI.',
      project_elevator_name: 'Elevator Landing',
      project_elevator_description: 'Promocyjny landing page dla serwisu wind.',
      project_type_fullstack: 'Full-stack',
      project_type_landing: 'Landing',
      project_action_view: 'Zobacz projekt',
      toggle_theme: 'Przełącz motyw'
    }
  },
  en: {
    translation: {
      name_full: 'Denys Muratov',
      name_initials: 'DM',
      hero_heading: 'Denys Muratov',
      hero_role: 'Full-stack engineer',
      hero_sub: 'Frontend & Backend: React, Chakra UI, Node.js, Express.js, MongoDB/Mongoose, JWT, Axios, Nodemailer/SparkPost, Handlebars.',
      contacts_header: 'Contacts',
      contact_email_cta: 'Email me',
      contact_phone_cta: 'Call me',
      contact_linkedin_cta: 'LinkedIn',
      messengers_header: 'Messengers',
      messenger_telegram_cta: 'Message on Telegram',
      github_cta: 'GitHub',
      made_by: 'Made by {{name}}',
      services_header: 'Services',
      services_intro: 'I join teams to launch and evolve digital products — from discovery to scale and long-term care.',
      services_item_build: 'Product build & launch: landing pages, SPA/SSR apps, admin consoles.',
      services_item_support: 'Technical support & SLA: monitoring, rapid fixes, team enablement.',
      services_item_extend: 'Modernisation: new features, refactoring, performance improvements.',
      services_item_integration: 'Integrations & automation: payments, CRM, service APIs, email and webhooks.',
      services_item_audit: 'Audit & optimisation: Lighthouse, security, developer experience, KPI tracking.',
      projects_header: 'Recent projects',
      projects_intro: 'Highlights: one full-stack product and two landing pages for campaigns.',
      project_bakery_name: 'Bakery Pet',
      project_bakery_description: 'Full-stack e-commerce: React + Chakra UI, Node.js/Express, MongoDB/Mongoose, and JWT.',
      project_cafe_name: 'Cafe Julia',
      project_cafe_description: 'Landing page with menu and booking form on Chakra UI.',
      project_elevator_name: 'Elevator Landing',
      project_elevator_description: 'Promotional landing page for an elevator service.',
      project_type_fullstack: 'Full-stack',
      project_type_landing: 'Landing',
      project_action_view: 'View project',
      toggle_theme: 'Toggle theme'
    }
  }
} as const satisfies Record<SupportedLanguage, { translation: Record<string, string> }>

const STORAGE_KEY = 'visitka:lang'
const FALLBACK_LANGUAGE: SupportedLanguage = 'ru'
const SUPPORTED_LANGUAGES: SupportedLanguage[] = ['ru', 'uk', 'pl', 'en']

const getInitialLanguage = (): SupportedLanguage => {
  if (typeof window === 'undefined') {
    return FALLBACK_LANGUAGE
  }

  const persisted = window.localStorage.getItem(STORAGE_KEY) as SupportedLanguage | null
  if (persisted && SUPPORTED_LANGUAGES.includes(persisted)) {
    return persisted
  }

  const navigatorLanguages = typeof navigator !== 'undefined'
    ? navigator.languages ?? [navigator.language]
    : []

  const normalized = navigatorLanguages
    .map((lang) => lang?.split('-')[0]?.toLowerCase())
    .find((lang): lang is SupportedLanguage => lang != null && SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage))

  return normalized ?? FALLBACK_LANGUAGE
}

const initialLanguage = getInitialLanguage()

i18n
  .use(initReactI18next)
  .init({
    resources: RESOURCES,
    lng: initialLanguage,
    fallbackLng: FALLBACK_LANGUAGE,
    supportedLngs: SUPPORTED_LANGUAGES,
    interpolation: { escapeValue: false }
  })

if (typeof window !== 'undefined') {
  i18n.on('languageChanged', (language) => {
    if (SUPPORTED_LANGUAGES.includes(language as SupportedLanguage)) {
      window.localStorage.setItem(STORAGE_KEY, language)
    }
  })
}

export default i18n




