import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

type SupportedLanguage = 'ru' | 'uk' | 'pl'

const RESOURCES = {
  ru: {
    translation: {
      name_full: 'Денис Муратов',
      name_initials: 'ДМ',
      hero_title: '{{name}} - фронтенд-разработчик',
      hero_sub: 'React, Chakra UI, i18n, SPA/SSR',
      contact_cta: 'Связаться',
      made_by: 'Сделано {{name}}',
      services_header: 'Услуги',
      services_text: 'Лендинги под ключ, i18n, адаптив, интеграции (Nova Poshta, email-рассылки), оптимизация Lighthouse.',
      projects_header: 'Недавние проекты',
      projects_text: 'Bakery Pet, Cafe Julia, Elevator Landing - стек React + Chakra UI, GitHub Pages/Render.',
      toggle_theme: 'Переключить тему'
    }
  },
  uk: {
    translation: {
      name_full: 'Денис Муратов',
      name_initials: 'ДМ',
      hero_title: '{{name}} - фронтенд-розробник',
      hero_sub: 'React, Chakra UI, i18n, SPA/SSR',
      contact_cta: "Зв'язатися",
      made_by: 'Зроблено {{name}}',
      services_header: 'Послуги',
      services_text: 'Лендинги під ключ, i18n, адаптив, інтеграції (Nova Poshta, email-розсилки), оптимізація Lighthouse.',
      projects_header: 'Останні проєкти',
      projects_text: 'Bakery Pet, Cafe Julia, Elevator Landing - стек React + Chakra UI, GitHub Pages/Render.',
      toggle_theme: 'Змінити тему'
    }
  },
  pl: {
    translation: {
      name_full: 'Denys Muratov',
      name_initials: 'DM',
      hero_title: '{{name}} - frontend developer',
      hero_sub: 'React, Chakra UI, i18n, SPA/SSR',
      contact_cta: 'Kontakt',
      made_by: 'Wykonane przez {{name}}',
      services_header: 'Usługi',
      services_text: 'Landing page, i18n, responsywność, integracje (Nova Poshta, e-maile), optymalizacja Lighthouse.',
      projects_header: 'Ostatnie projekty',
      projects_text: 'Bakery Pet, Cafe Julia, Elevator Landing - stack React + Chakra UI, GitHub Pages/Render.',
      toggle_theme: 'Przełącz motyw'
    }
  }
} as const satisfies Record<SupportedLanguage, { translation: Record<string, string> }>

const STORAGE_KEY = 'visitka:lang'
const FALLBACK_LANGUAGE: SupportedLanguage = 'ru'
const SUPPORTED_LANGUAGES: SupportedLanguage[] = ['ru', 'uk', 'pl']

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
