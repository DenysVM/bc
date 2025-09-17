import type { ChangeEvent } from 'react'
import { Box, Container, Heading, Text, Button, HStack, Link, IconButton, Select, VStack, Divider, useColorMode } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { SunIcon, MoonIcon } from '@chakra-ui/icons'

const AVAILABLE_LANGUAGES = ['ru', 'uk', 'pl'] as const
const DEFAULT_LANGUAGE = AVAILABLE_LANGUAGES[0]

type LanguageOption = (typeof AVAILABLE_LANGUAGES)[number]

export default function App() {
  const { t, i18n } = useTranslation()
  const { colorMode, toggleColorMode } = useColorMode()

  const normalizedLanguage = (i18n.resolvedLanguage || i18n.language || DEFAULT_LANGUAGE).split('-')[0]
  const resolvedLanguage = AVAILABLE_LANGUAGES.find((language) => language === normalizedLanguage) ?? DEFAULT_LANGUAGE
  const year = new Date().getFullYear()

  const handleLanguageChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextLanguage = event.target.value as LanguageOption
    i18n.changeLanguage(nextLanguage)
  }

  return (
    <Box minH="100dvh" display="flex" flexDir="column">
      <Container as="header" maxW="4xl" py={4} display="flex" justifyContent="space-between" alignItems="center">
        <HStack spacing={3}>
          <Heading size="md">{t('name_initials')}</Heading>
          <Text fontSize="sm" opacity={0.8}>{t('hero_sub')}</Text>
        </HStack>
        <HStack spacing={2}>
          <Select size="sm" w="auto" value={resolvedLanguage} onChange={handleLanguageChange}>
            {AVAILABLE_LANGUAGES.map((language) => (
              <option key={language} value={language}>{language.toUpperCase()}</option>
            ))}
          </Select>
          <IconButton
            aria-label={t('toggle_theme')}
            size="sm"
            onClick={toggleColorMode}
            icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
          />
        </HStack>
      </Container>

      <Container as="main" maxW="4xl" py={{ base: 10, md: 16 }} flex="1 1 auto">
        <VStack align="start" spacing={6}>
          <Heading size="2xl">{t('hero_title', { name: t('name_full') })}</Heading>
          <Text fontSize="lg" opacity={0.9}>{t('hero_sub')}</Text>

          <HStack spacing={4}>
            <Button as={Link} href="mailto:muratov.d@gmail.com" colorScheme="teal">{t('contact_cta')}</Button>
            <Button as={Link} href="tel:+48571390808" variant="outline">+48-571-390-808</Button>
            <Button as={Link} href="https://github.com/DenysVM" variant="outline" isExternal>GitHub</Button>
          </HStack>

          <Divider />

          <Heading size="md">{t('services_header')}</Heading>
          <Text>{t('services_text')}</Text>

          <Heading size="md">{t('projects_header')}</Heading>
          <Text>{t('projects_text')}</Text>
        </VStack>
      </Container>

      <Container as="footer" maxW="4xl" py={6} opacity={0.8}>
        <HStack justify="space-between">
          <Text fontSize="sm">© {year} {t('name_full')}</Text>
          <Link fontSize="sm" href="mailto:muratov.d@gmail.com">{t('made_by', { name: t('name_full') })}</Link>
        </HStack>
      </Container>
    </Box>
  )
}
