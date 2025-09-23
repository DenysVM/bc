import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactElement } from 'react'
import {
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Heading,
  HStack,
  Icon,
  IconButton,
  SimpleGrid,
  Stack,
  StackDivider,
  Text,
  VStack,
  Wrap,
  WrapItem,
  useColorMode,
  useColorModeValue,
  useDisclosure,
} from '@chakra-ui/react'
import type { ButtonProps, IconProps } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import {
  CheckCircleIcon,
  ChevronUpIcon,
  EmailIcon,
  ExternalLinkIcon,
  MoonIcon,
  PhoneIcon,
  SunIcon,
} from '@chakra-ui/icons'

const AVAILABLE_LANGUAGES = ['ru', 'uk', 'pl', 'en'] as const

const NAV_SECTIONS = [
  { id: 'hero', labelKey: 'nav_overview' },
  { id: 'services', labelKey: 'nav_services' },
  { id: 'projects', labelKey: 'nav_projects' },
  { id: 'contacts', labelKey: 'nav_contacts' },
] as const

const NAV_SCROLL_DELAY_MS = 220

type LanguageOption = (typeof AVAILABLE_LANGUAGES)[number]

type ContactLink = {
  key: string
  labelKey: string
  href: string
  icon: ReactElement
  isExternal?: boolean
}

type ProjectItem = {
  key: 'bakery' | 'cafe' | 'elevator'
  href: string
  type: 'fullstack' | 'landing'
}

const SERVICE_KEYS = ['services_item_build', 'services_item_support', 'services_item_extend', 'services_item_integration', 'services_item_audit'] as const

const HERO_STACKS = [
  {
    key: 'frontend',
    titleKey: 'hero_stack_frontend_title',
    items: [
      'hero_stack_frontend_item_react',
      'hero_stack_frontend_item_typescript',
      'hero_stack_frontend_item_ui',
      'hero_stack_frontend_item_tooling',
    ],
  },
  {
    key: 'backend',
    titleKey: 'hero_stack_backend_title',
    items: [
      'hero_stack_backend_item_node',
      'hero_stack_backend_item_api',
      'hero_stack_backend_item_database',
      'hero_stack_backend_item_automation',
    ],
  },
] as const

const DEFAULT_LANGUAGE: LanguageOption = 'en'
const TELEGRAM_LINK = 'https://t.me/+48571390808'
const EMAIL_LINK = 'mailto:muratov.d@gmail.com'
const PHONE_LINK = 'tel:+48571390808'
const GITHUB_LINK = 'https://github.com/DenysVM'
const LINKEDIN_LINK = 'https://www.linkedin.com/in/denys-muratov/'

const CONTACT_LINKS: ContactLink[] = [
  {
    key: 'email',
    labelKey: 'contact_email_cta',
    href: EMAIL_LINK,
    icon: <EmailIcon boxSize={5} />,
  },
  {
    key: 'phone',
    labelKey: 'contact_phone_cta',
    href: PHONE_LINK,
    icon: <PhoneIcon boxSize={5} />,
  },
  {
    key: 'linkedin',
    labelKey: 'contact_linkedin_cta',
    href: LINKEDIN_LINK,
    icon: <ExternalLinkIcon boxSize={5} />,
    isExternal: true,
  },
  {
    key: 'github',
    labelKey: 'github_cta',
    href: GITHUB_LINK,
    icon: <ExternalLinkIcon boxSize={5} />,
    isExternal: true,
  },
]

const PROJECTS: ProjectItem[] = [
  { key: 'bakery', href: 'https://denysvm.github.io/bakery-pet/', type: 'fullstack' },
  { key: 'cafe', href: 'https://denysvm.github.io/cafe-julia/', type: 'landing' },
  { key: 'elevator', href: 'https://denysvm.github.io/elevator-landing/', type: 'landing' },
]

const ACTION_BUTTON_BASE_PROPS: Partial<ButtonProps> = {
  variant: 'solid',
  borderRadius: 'lg',
  boxShadow: 'md',
  fontWeight: 'semibold',
  px: 6,
  py: 3,
  height: 'auto',
  minH: '3rem',
  transition: 'all 0.15s ease',
  _hover: { boxShadow: 'lg', transform: 'translateY(-1px)' },
  _active: { transform: 'translateY(0)' },
}

const TELEGRAM_BG = 'linear-gradient(135deg, #37aee2 0%, #1e96c8 100%)'
const TELEGRAM_BG_HOVER = 'linear-gradient(135deg, #2a9bd6 0%, #1c84b8 100%)'

const AnimatedBurger = ({ isOpen }: { isOpen: boolean }) => {
  const lineColor = useColorModeValue('gray.800', 'whiteAlpha.900')

  return (
    <Box position="relative" w="22px" h="18px" aria-hidden="true">
      <Box
        position="absolute"
        left={0}
        top={isOpen ? '8px' : '2px'}
        w="full"
        h="2px"
        borderRadius="full"
        bg={lineColor}
        transform={isOpen ? 'rotate(45deg)' : 'none'}
        transition="all 0.2s ease"
      />
      <Box
        position="absolute"
        left={0}
        top="8px"
        w="full"
        h="2px"
        borderRadius="full"
        bg={lineColor}
        opacity={isOpen ? 0 : 1}
        transform={isOpen ? 'translateX(4px)' : 'none'}
        transition="all 0.2s ease"
      />
      <Box
        position="absolute"
        left={0}
        bottom={isOpen ? '8px' : '2px'}
        w="full"
        h="2px"
        borderRadius="full"
        bg={lineColor}
        transform={isOpen ? 'rotate(-45deg)' : 'none'}
        transition="all 0.2s ease"
      />
    </Box>
  )
}

const TELEGRAM_BG_ACTIVE = 'linear-gradient(135deg, #1e96c8 0%, #1a76a8 100%)'

const TelegramIcon = (props: IconProps) => (
  <Icon viewBox="0 0 24 24" {...props}>
    <path
      fill="currentColor"
      d="M21.5 3.2 3.47 9.97c-.83.32-.79 1.52.06 1.78l4.84 1.48 1.88 5.89c.27.84 1.35.97 1.83.23l2.87-4.41 4.85 3.47c.63.45 1.52.13 1.7-.61l2.83-11.8c.21-.9-.62-1.69-1.73-1.4Z"
    />
  </Icon>
)

export default function App() {
  const { t, i18n } = useTranslation()
  const { colorMode, toggleColorMode } = useColorMode()
  const { isOpen, onOpen, onClose } = useDisclosure()

  const headerRef = useRef<HTMLDivElement | null>(null)
  const [isHeaderVisible, setIsHeaderVisible] = useState(true)


  const normalizedLanguage = (i18n.resolvedLanguage || i18n.language || DEFAULT_LANGUAGE).split('-')[0]
  const resolvedLanguage = AVAILABLE_LANGUAGES.find((language) => language === normalizedLanguage) ?? DEFAULT_LANGUAGE
  const year = new Date().getFullYear()

  const sectionBg = useColorModeValue('gray.50', 'gray.800')
  const cardBg = useColorModeValue('white', 'gray.900')
  const borderColor = useColorModeValue('gray.200', 'gray.700')
  const projectTileBg = useColorModeValue('gray.50', 'gray.800')
  const contactButtonBg = useColorModeValue('gray.100', 'whiteAlpha.200')
  const contactButtonHoverBg = useColorModeValue('gray.200', 'whiteAlpha.300')
  const contactButtonColor = useColorModeValue('gray.800', 'whiteAlpha.900')
  const headerButtonHoverBg = colorMode === 'light' ? 'gray.100' : 'whiteAlpha.200'
  const headerButtonActiveBg = colorMode === 'light' ? 'gray.200' : 'whiteAlpha.300'

  useEffect(() => {
    const node = headerRef.current
    if (!node) {
      return
    }

    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries
      setIsHeaderVisible(entry?.isIntersecting ?? false)
    })

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [])


  const handleLanguageChange = useCallback(
    (nextLanguage: LanguageOption) => {
      if (nextLanguage !== resolvedLanguage) {
        i18n.changeLanguage(nextLanguage)
      }
    },
    [i18n, resolvedLanguage]
  )

  const handleScrollTo = useCallback((sectionId: string) => {
    if (typeof document === 'undefined') {
      return
    }

    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleNavClick = useCallback(
    (sectionId: string) => {
      onClose()

      if (typeof window !== 'undefined') {
        window.setTimeout(() => {
          handleScrollTo(sectionId)
        }, NAV_SCROLL_DELAY_MS)
      } else {
        handleScrollTo(sectionId)
      }
    },
    [handleScrollTo, onClose]
  )

  const showBackToTop = !isHeaderVisible

  return (
    <Box minH="100dvh" display="flex" flexDir="column" bg={sectionBg}>
      <Container
        as="header"
        ref={headerRef}
        maxW="4xl"
        py={3}
        display="flex"
        alignItems="center"
        justifyContent="space-between"
      >
        <Heading size="lg" fontWeight="bold" letterSpacing="tight">{t('name_initials')}</Heading>
        <IconButton
          aria-label={t('nav_open_menu')}
          icon={<AnimatedBurger isOpen={isOpen} />}
          variant="ghost"
          size="md"
          onClick={onOpen}
          borderRadius="full"
          boxShadow="md"
          transition="all 0.2s ease"
          _hover={{ transform: 'translateY(-1px)', boxShadow: 'lg', bg: headerButtonHoverBg }}
          _active={{ transform: 'translateY(0)', boxShadow: 'md', bg: headerButtonActiveBg }}
        />
      </Container>

      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="xs">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerBody>
            <VStack align="stretch" spacing={8} mt={4}>
              <Stack spacing={3}>
                <Text fontSize="sm" fontWeight="semibold" textTransform="uppercase" opacity={0.7}>
                  {t('nav_sections_title')}
                </Text>
                <VStack align="stretch" spacing={2}>
                  {NAV_SECTIONS.map(({ id, labelKey }) => (
                    <Button key={id} variant="ghost" justifyContent="flex-start" onClick={() => handleNavClick(id)}>
                      {t(labelKey)}
                    </Button>
                  ))}
                </VStack>
              </Stack>

              <Divider />

              <Stack spacing={3}>
                <Text fontSize="sm" fontWeight="semibold" textTransform="uppercase" opacity={0.7}>
                  {t('menu_language_title')}
                </Text>
                <Wrap spacing={2}>
                  {AVAILABLE_LANGUAGES.map((language) => (
                    <WrapItem key={language}>
                      <Button
                        size="sm"
                        px={3}
                        minW="auto"
                        onClick={() => handleLanguageChange(language)}
                        colorScheme={language === resolvedLanguage ? 'teal' : undefined}
                        variant={language === resolvedLanguage ? 'solid' : 'ghost'}
                      >
                        {language.toUpperCase()}
                      </Button>
                    </WrapItem>
                  ))}
                </Wrap>
              </Stack>

              <Stack spacing={3}>
                <Text fontSize="sm" fontWeight="semibold" textTransform="uppercase" opacity={0.7}>
                  {t('menu_theme_title')}
                </Text>
                <IconButton
                  aria-label={t('toggle_theme')}
                  onClick={toggleColorMode}
                  icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
                  variant="outline"
                  size="sm"
                  borderRadius="full"
                  alignSelf="flex-start"
                />
              </Stack>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <Container as="main" maxW="4xl" pt={{ base: 4, md: 6 }} pb={{ base: 10, md: 16 }} flex="1 1 auto">
        <Stack spacing={10} w="full">
          <Box
            id="hero"
            bg={cardBg}
            borderRadius="2xl"
            borderWidth="1px"
            borderColor={borderColor}
            p={{ base: 5, md: 7 }}
            boxShadow="sm"
            scrollMarginTop={{ base: '5rem', md: '6rem' }}
          >
            <Stack spacing={6} align="start">
              <Stack spacing={3} align="start">
                <Heading size="3xl">{t('hero_heading')}</Heading>
                <Badge colorScheme="purple" borderRadius="full" px={3} py={1} fontSize="md">
                  {t('hero_role')}
                </Badge>
                <Text fontSize="lg" opacity={0.9}>
                  {t('hero_sub')}
                </Text>
                <Text fontSize="md" opacity={0.8}>
                  {t('hero_stack_intro')}
                </Text>
              </Stack>
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                {HERO_STACKS.map(({ key, titleKey, items }) => (
                  <Stack
                    key={key}
                    spacing={3}
                    bg={projectTileBg}
                    borderRadius="md"
                    borderWidth="1px"
                    borderColor={borderColor}
                    p={4}
                    w="full"
                  >
                    <Heading size="sm">{t(titleKey)}</Heading>
                    {items.map((itemKey) => (
                      <HStack key={itemKey} align="start" spacing={3}>
                        <CheckCircleIcon color="teal.400" boxSize={5} mt={1} />
                        <Text>{t(itemKey)}</Text>
                      </HStack>
                    ))}
                  </Stack>
                ))}
              </SimpleGrid>
            </Stack>
          </Box>

          <Box
            id="services"
            bg={cardBg}
            borderRadius="2xl"
            borderWidth="1px"
            borderColor={borderColor}
            p={{ base: 5, md: 7 }}
            boxShadow="sm"
            scrollMarginTop={{ base: '5rem', md: '6rem' }}
          >
            <VStack align="start" spacing={4}>
              <Heading size="md">{t('services_header')}</Heading>
              <Text opacity={0.85}>{t('services_intro')}</Text>
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                {SERVICE_KEYS.map((serviceKey) => (
                  <HStack
                    key={serviceKey}
                    align="start"
                    spacing={3}
                    bg={projectTileBg}
                    borderRadius="md"
                    borderWidth="1px"
                    borderColor={borderColor}
                    p={4}
                  >
                    <CheckCircleIcon color="teal.400" boxSize={5} mt={1} />
                    <Text>{t(serviceKey)}</Text>
                  </HStack>
                ))}
              </SimpleGrid>
            </VStack>
          </Box>

          <Box
            id="projects"
            bg={cardBg}
            borderRadius="2xl"
            borderWidth="1px"
            borderColor={borderColor}
            p={{ base: 5, md: 7 }}
            boxShadow="sm"
            scrollMarginTop={{ base: '5rem', md: '6rem' }}
          >
            <VStack align="start" spacing={6}>
              <VStack align="start" spacing={2}>
                <Heading size="md">{t('projects_header')}</Heading>
                <Text opacity={0.85}>{t('projects_intro')}</Text>
              </VStack>
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} w="full">
                {PROJECTS.map(({ key, href, type }) => (
                  <Stack
                    key={key}
                    spacing={3}
                    borderWidth="1px"
                    borderColor={borderColor}
                    borderRadius="xl"
                    p={4}
                    bg={projectTileBg}
                    height="100%"
                  >
                    <HStack justify="space-between" align="start">
                      <Heading size="sm">{t(`project_${key}_name`)}</Heading>
                      <Badge colorScheme={type === 'fullstack' ? 'purple' : 'blue'}>
                        {t(`project_type_${type}`)}
                      </Badge>
                    </HStack>
                    <Text fontSize="sm" opacity={0.8}>
                      {t(`project_${key}_description`)}
                    </Text>
                    <Button
                      as="a"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      colorScheme="teal"
                      size="sm"
                      leftIcon={<ExternalLinkIcon />}
                      mt="auto"
                      alignSelf="flex-start"
                    >
                      {t('project_action_view')}
                    </Button>
                  </Stack>
                ))}
              </SimpleGrid>
            </VStack>
          </Box>

          <Box
            id="contacts"
            bg={cardBg}
            borderRadius="2xl"
            borderWidth="1px"
            borderColor={borderColor}
            p={{ base: 5, md: 7 }}
            boxShadow="sm"
            scrollMarginTop={{ base: '5rem', md: '6rem' }}
          >
            <Stack spacing={6} divider={<StackDivider borderColor={borderColor} />}>
              <VStack align="start" spacing={3}>
                <Heading size="sm" textTransform="uppercase" letterSpacing="wide" fontWeight="semibold" opacity={0.7}>
                  {t('contacts_header')}
                </Heading>
                <Wrap spacing={3} w="full">
                  {CONTACT_LINKS.map(({ key, labelKey, href, icon, isExternal }) => (
                    <WrapItem key={key} w={{ base: 'full', sm: 'auto' }}>
                      <Button
                        as="a"
                        href={href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        {...ACTION_BUTTON_BASE_PROPS}
                        leftIcon={icon}
                        w={{ base: 'full', sm: '13rem' }}
                        bg={contactButtonBg}
                        color={contactButtonColor}
                        borderWidth="1px"
                        borderColor={borderColor}
                        _hover={{ bg: contactButtonHoverBg, boxShadow: 'lg', transform: 'translateY(-1px)' }}
                      >
                        {t(labelKey)}
                      </Button>
                    </WrapItem>
                  ))}
                </Wrap>
              </VStack>

              <VStack align="start" spacing={3}>
                <Heading size="sm" textTransform="uppercase" letterSpacing="wide" fontWeight="semibold" opacity={0.7}>
                  {t('messengers_header')}
                </Heading>
                <Button
                  as="a"
                  href={TELEGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...ACTION_BUTTON_BASE_PROPS}
                  bgGradient={TELEGRAM_BG}
                  color="white"
                  _hover={{ ...ACTION_BUTTON_BASE_PROPS._hover, bgGradient: TELEGRAM_BG_HOVER }}
                  _active={{ ...ACTION_BUTTON_BASE_PROPS._active, bgGradient: TELEGRAM_BG_ACTIVE }}
                  leftIcon={<TelegramIcon boxSize={5} color="white" />}
                >
                  {t('messenger_telegram_cta')}
                </Button>
              </VStack>
            </Stack>
          </Box>
        </Stack>
      </Container>

      <Container as="footer" maxW="4xl" py={6} opacity={0.8}>
        <Text fontSize="sm">&copy; {year} {t('name_full')}</Text>
      </Container>

      <Box
        position="fixed"
        bottom={{ base: 6, md: 8 }}
        right={{ base: 4, md: 8 }}
        zIndex={20}
        pointerEvents={showBackToTop ? 'auto' : 'none'}
        opacity={showBackToTop ? 1 : 0}
        transform={showBackToTop ? 'translateY(0)' : 'translateY(8px)'}
        transition="all 0.2s ease"
      >
        <IconButton
          aria-label={t('back_to_top')}
          icon={<ChevronUpIcon />}
          colorScheme="teal"
          borderRadius="full"
          boxShadow="lg"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />
      </Box>
    </Box>
  )
}
