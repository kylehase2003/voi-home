# Graph Report - voi home website  (2026-12-14)

## Corpus Check
- 242 files · ~144,521 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1278 nodes · 3117 edges · 74 communities (59 shown, 15 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6255b07a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PropertiesManagement.tsx
- dependencies
- QuickFilterBar.tsx
- App.tsx
- StatsOverlay.tsx
- Button
- hooks/use-toast.ts
- services/index.ts
- TurkishCitizenship.tsx
- SEOHead.tsx
- package.json
- sidebar.tsx
- constants/property.ts
- guides/index.ts
- municipalities.ts
- drawer.tsx
- TypeScript App Config
- Dev Tool Dependencies
- Shadcn UI Config
- TypeScript Node Config
- carousel.tsx
- Button
- MapPicker.tsx
- PropertiesMap.tsx
- useProperties.ts
- Form Components
- ShatterHero.tsx
- Project Setup Docs
- Charts Data Visualization
- command.tsx
- Properties.tsx
- types.ts
- Contact Reply Email Function
- TypeScript Root Config
- class-variance-authority
- RichTextEditor.tsx
- Property
- Navigation Menu Component
- context-menu.tsx
- RestoreHiddenOptions.tsx
- Build Scripts
- cn
- scroll-area.tsx
- Contact Email Function
- Voi Home — Voice
- react-i18next
- utils.ts
- RevealOnScroll.tsx
- Properties.tsx
- CLAUDE.md
- Pill Picker Component
- Vite Build Config
- routes.ts
- prerender.mjs
- eslint.config.js
- ErrorBoundary.tsx
- indexnow.mjs
- PropertyCard.tsx
- Hero Villa - Luxury Modern Villa with Infinity Pool at Sunset
- OG Preview Function
- generate-sitemap.ts
- Sitemap Edge Function
- Favicon Assets
- Crawler Configuration
- OG Social Share Image (Mr. Property Brand — Outdated)
- Aspect Ratio Component
- Collapsible Component
- Tailwind Configuration
- Placeholder Image
- Project README
- react

## God Nodes (most connected - your core abstractions)
1. `cn()` - 237 edges
2. `react` - 102 edges
3. `lucide-react` - 81 edges
4. `react-i18next` - 73 edges
5. `Button` - 45 edges
6. `react-router-dom` - 43 edges
7. `Header()` - 31 edges
8. `RevealOnScroll()` - 31 edges
9. `App()` - 28 edges
10. `supabase` - 25 edges

## Surprising Connections (you probably didn't know these)
- `HTML Entry Point` --references--> `Voi Home Logo — Apple Touch Icon`  [EXTRACTED]
  index.html → public/apple-touch-icon.png
- `HTML Entry Point` --references--> `Voi Home Favicon 16x16`  [EXTRACTED]
  index.html → public/favicon-16x16.png
- `PropertyCardProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCard.tsx → src/types/property.ts
- `PropertyCardMinimalProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCardMinimal.tsx → src/types/property.ts
- `Props` --references--> `PropertyFilters`  [EXTRACTED]
  src/components/property/QuickFilterBar.tsx → src/types/property.ts

## Import Cycles
- None detected.

## Communities (74 total, 15 thin omitted)

### Community 0 - "PropertiesManagement.tsx"
Cohesion: 0.05
Nodes (83): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, sonner, DeletableSelect(), DeletableSelectProps, AffectedProperty, DeleteConfirmDialog() (+75 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "QuickFilterBar.tsx"
Cohesion: 0.14
Nodes (15): @radix-ui/react-popover, CITIES, fmt(), LAYOUTS, Option(), OTHER_AREAS, Pill(), POPULAR_AREAS (+7 more)

### Community 3 - "App.tsx"
Cohesion: 0.08
Nodes (31): i18next, next-themes, react-dom, About, App(), Auth, BlogDetail, Blogs (+23 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.29
Nodes (7): Stat, StatBand(), StatBandProps, Stat, StatsOverlay(), StatsOverlayProps, skipCountUp()

### Community 5 - "Button"
Cohesion: 0.19
Nodes (12): PartnerLogo, PartnerStrip(), PhotoScroller(), ProcessSteps(), ProcessStepsProps, Step, PropertyScrollShowcase(), FeaturedProperties() (+4 more)

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.07
Nodes (41): @radix-ui/react-toast, MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps, PropertyCard() (+33 more)

### Community 7 - "services/index.ts"
Cohesion: 0.12
Nodes (12): ServiceCardProps, SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, ServiceDef, ServiceLang (+4 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.09
Nodes (27): @radix-ui/react-accordion, PASSPORT_CREDIT, PassportMock(), faqLang(), FaqList(), FaqListProps, LINK_LABEL, FaqTeaser() (+19 more)

### Community 9 - "SEOHead.tsx"
Cohesion: 0.14
Nodes (17): react-helmet-async, Blog, BlogCategoryPicker(), Crumb, ORG_ID, SEOHeadProps, SITE_URL, findGuide() (+9 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (35): name, private, type, version, autoprefixer, clsx, date-fns, embla-carousel-auto-scroll (+27 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.05
Nodes (55): @radix-ui/react-checkbox, zod, Voi Luxury Real Estate Logo (Auth Variant), CustomCursor(), DashboardSidebar(), DashboardSidebarProps, MaintenanceCheck(), MaintenanceCheckProps (+47 more)

### Community 12 - "constants/property.ts"
Cohesion: 0.11
Nodes (16): ALANYA_DISTRICTS, ANKARA_DISTRICTS, ANTALYA_DISTRICTS, BENEFIT_OPTIONS, BODRUM_DISTRICTS, BURSA_DISTRICTS, CONSTRUCTION_STATUSES, DEFAULT_FEATURES (+8 more)

### Community 13 - "guides/index.ts"
Cohesion: 0.11
Nodes (13): howToBuy, offPlan, residencePermit, tapuGuide, dailyLife, europeanVsAsianSide, familyAreas, livingInIstanbul (+5 more)

### Community 14 - "municipalities.ts"
Cohesion: 0.10
Nodes (9): dompurify, PhotoScrollerProps, MUNICIPALITIES, Municipality, Article, COPY, Folio(), Lang (+1 more)

### Community 15 - "drawer.tsx"
Cohesion: 0.22
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 16 - "TypeScript App Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleDetection, moduleResolution (+11 more)

### Community 17 - "Dev Tool Dependencies"
Cohesion: 0.11
Nodes (19): devDependencies, autoprefixer, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, lovable-tagger (+11 more)

### Community 18 - "Shadcn UI Config"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, rsc, $schema (+8 more)

### Community 19 - "TypeScript Node Config"
Cohesion: 0.12
Nodes (15): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+7 more)

### Community 20 - "carousel.tsx"
Cohesion: 0.14
Nodes (19): embla-carousel-react, FAQItem, PropertyFAQ(), Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps (+11 more)

### Community 21 - "Button"
Cohesion: 0.17
Nodes (20): react-router-dom, CitizenshipBanner(), ServicesIndex(), ServicesIndexProps, LanguageSwitcher(), ServiceCard(), ServicesCta(), ServicesCtaProps (+12 more)

### Community 22 - "MapPicker.tsx"
Cohesion: 0.10
Nodes (27): leaflet, open-location-code, @radix-ui/react-tabs, react-leaflet, LanguageTabsProps, DEFAULT_CENTER, isFullPlusCode(), isValidPlusCode() (+19 more)

### Community 23 - "PropertiesMap.tsx"
Cohesion: 0.17
Nodes (11): @maplibre/maplibre-gl-leaflet, LoadingSpinner(), LoadingSpinnerProps, compactPrice(), FitBoundsProps, groupIcon(), MAP_STYLES, MapStyle (+3 more)

### Community 24 - "useProperties.ts"
Cohesion: 0.21
Nodes (14): TURKEY_FILTER, FilterOption, PropertyFilters(), PropertyFiltersProps, COUNTRIES, getDistrictsForCity(), TURKIYE_CITIES, getCityAliases() (+6 more)

### Community 25 - "Form Components"
Cohesion: 0.19
Nodes (12): @radix-ui/react-label, react-hook-form, FormControl, FormDescription, FormFieldContext, FormFieldContextValue, FormItem, FormItemContext (+4 more)

### Community 26 - "ShatterHero.tsx"
Cohesion: 0.12
Nodes (4): SLOT(), TILES, FilterOption, FilterOptions

### Community 27 - "Project Setup Docs"
Cohesion: 0.17
Nodes (8): Code Quality Guidelines, Google Analytics GA4 (G-ERQ8NMYJ6P), Google Tag Manager (GTM-T2QKMTMP), HTML Entry Point, Voi Home Logo — Apple Touch Icon, Voi Home Favicon 16x16, Supabase Cloud Backend, Voi Home Setup Checklist

### Community 28 - "Charts Data Visualization"
Cohesion: 0.23
Nodes (10): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartTooltipContent, getPayloadConfigFromPayload() (+2 more)

### Community 29 - "command.tsx"
Cohesion: 0.11
Nodes (16): cmdk, @radix-ui/react-dialog, Command, CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem (+8 more)

### Community 30 - "Properties.tsx"
Cohesion: 0.17
Nodes (12): lucide-react, Header(), LanguageSwitcherProps, NotFoundState(), NotFoundStateProps, DropdownMenuContent, DropdownMenuItem, SheetContent (+4 more)

### Community 31 - "types.ts"
Cohesion: 0.18
Nodes (10): CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, Json, Tables (+2 more)

### Community 32 - "Contact Reply Email Function"
Cohesion: 0.24
Nodes (10): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RequestBody, RESEND_API_KEY, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (+2 more)

### Community 33 - "TypeScript Root Config"
Cohesion: 0.18
Nodes (10): compilerOptions, allowJs, noImplicitAny, noUnusedLocals, noUnusedParameters, paths, skipLibCheck, strictNullChecks (+2 more)

### Community 34 - "class-variance-authority"
Cohesion: 0.18
Nodes (12): class-variance-authority, @radix-ui/react-toggle, @radix-ui/react-toggle-group, Alert, AlertDescription, AlertTitle, alertVariants, ToggleGroup (+4 more)

### Community 35 - "RichTextEditor.tsx"
Cohesion: 0.29
Nodes (6): @tiptap/extension-color, @tiptap/extension-text-style, @tiptap/react, @tiptap/starter-kit, colors, RichTextEditorProps

### Community 36 - "Property"
Cohesion: 0.21
Nodes (9): AreaDetails(), AreaDetailsProps, InvestmentReturns(), InvestmentReturnsProps, PropertyOverview(), PropertyOverviewProps, SortableRowProps, MarkerLayerProps (+1 more)

### Community 37 - "Navigation Menu Component"
Cohesion: 0.25
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 38 - "context-menu.tsx"
Cohesion: 0.18
Nodes (10): @radix-ui/react-context-menu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut() (+2 more)

### Community 39 - "RestoreHiddenOptions.tsx"
Cohesion: 0.38
Nodes (6): DEFAULT_CATEGORY_LABELS, formatStatusValue(), formatTransactionValue(), HiddenDefaults, RestoreHiddenOptions(), RestoreHiddenOptionsProps

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

### Community 41 - "cn"
Cohesion: 0.08
Nodes (36): @radix-ui/react-dropdown-menu, AlertDialogOverlay, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage (+28 more)

### Community 42 - "scroll-area.tsx"
Cohesion: 0.50
Nodes (3): @radix-ui/react-scroll-area, ScrollArea, ScrollBar

### Community 43 - "Contact Email Function"
Cohesion: 0.43
Nodes (6): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RESEND_API_KEY, validateInput()

### Community 44 - "Voi Home — Voice"
Cohesion: 0.33
Nodes (5): Arabic and Russian, Audiences, Mechanics, Principles, Voi Home — Voice

### Community 45 - "react-i18next"
Cohesion: 0.15
Nodes (13): react-i18next, Voi Logo (White/Light Variant, PNG), Voi Logo (White Variant, PNG), Footer(), TikTokIcon(), TikTokIconProps, MapSection(), absolute() (+5 more)

### Community 46 - "utils.ts"
Cohesion: 0.10
Nodes (13): input-otp, @radix-ui/react-tooltip, react-resizable-panels, OptimizedImageProps, HoverCardContent, InputOTP, InputOTPGroup, InputOTPSeparator (+5 more)

### Community 48 - "RevealOnScroll.tsx"
Cohesion: 0.09
Nodes (19): AboutHero(), AboutHeroProps, FeatureRowProps, FounderProfileProps, ManifestoItem, ManifestoList(), ManifestoListProps, ServiceRow (+11 more)

### Community 49 - "Properties.tsx"
Cohesion: 0.17
Nodes (13): @radix-ui/react-slot, ButtonProps, buttonVariants, Calendar(), CalendarProps, Pagination(), PaginationContent, PaginationEllipsis() (+5 more)

### Community 53 - "Pill Picker Component"
Cohesion: 0.50
Nodes (4): pillClass(), PillOption, PillPicker(), PillPickerProps

### Community 54 - "Vite Build Config"
Cohesion: 0.50
Nodes (3): lovable-tagger, vite, @vitejs/plugin-react-swc

### Community 55 - "routes.ts"
Cohesion: 0.40
Nodes (3): OurServices(), getBlogUrl(), ROUTES

### Community 56 - "prerender.mjs"
Cohesion: 0.20
Nodes (13): CONCURRENCY, DIST, main(), worker(), MIME, outFile(), PIXEL, puppeteer (+5 more)

### Community 57 - "eslint.config.js"
Cohesion: 0.33
Nodes (5): @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, typescript-eslint

### Community 58 - "ErrorBoundary.tsx"
Cohesion: 0.22
Nodes (3): ErrorBoundary, Props, State

### Community 60 - "indexnow.mjs"
Cohesion: 0.22
Nodes (9): changed, current, expectedSitemap, fileFor(), key, previous, removed, signature() (+1 more)

### Community 61 - "PropertyCard.tsx"
Cohesion: 0.10
Nodes (20): Blog, BlogCardMinimal(), BlogCardMinimalProps, Testimonial, TestimonialBreak(), TestimonialBreakProps, OptimizedImage, constructionStatusTranslations (+12 more)

### Community 67 - "generate-sitemap.ts"
Cohesion: 0.22
Nodes (4): @supabase/supabase-js, SitemapEntry, staticEntries, today

### Community 89 - "react"
Cohesion: 0.08
Nodes (13): @radix-ui/react-avatar, @radix-ui/react-progress, @radix-ui/react-radio-group, react, CustomVideoPlayerProps, StatementSectionProps, Avatar, AvatarFallback (+5 more)

## Knowledge Gaps
- **31 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 530 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `PropertiesManagement.tsx`, `QuickFilterBar.tsx`, `App.tsx`, `StatsOverlay.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `SEOHead.tsx`, `package.json`, `sidebar.tsx`, `municipalities.ts`, `drawer.tsx`, `carousel.tsx`, `Button`, `MapPicker.tsx`, `PropertiesMap.tsx`, `useProperties.ts`, `Form Components`, `ShatterHero.tsx`, `Charts Data Visualization`, `command.tsx`, `Properties.tsx`, `class-variance-authority`, `RichTextEditor.tsx`, `Property`, `Navigation Menu Component`, `context-menu.tsx`, `cn`, `scroll-area.tsx`, `react-i18next`, `utils.ts`, `RevealOnScroll.tsx`, `Properties.tsx`, `ErrorBoundary.tsx`, `PropertyCard.tsx`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PropertiesManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.052166224580017684 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Properties.tsx` to `PropertiesManagement.tsx`, `QuickFilterBar.tsx`, `Button`, `hooks/use-toast.ts`, `services/index.ts`, `TurkishCitizenship.tsx`, `SEOHead.tsx`, `package.json`, `sidebar.tsx`, `municipalities.ts`, `carousel.tsx`, `Button`, `MapPicker.tsx`, `PropertiesMap.tsx`, `ShatterHero.tsx`, `command.tsx`, `RichTextEditor.tsx`, `Property`, `Navigation Menu Component`, `context-menu.tsx`, `RestoreHiddenOptions.tsx`, `cn`, `react-i18next`, `utils.ts`, `RevealOnScroll.tsx`, `Properties.tsx`, `ErrorBoundary.tsx`, `PropertyCard.tsx`, `react`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `PropertiesManagement.tsx`, `QuickFilterBar.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `sidebar.tsx`, `drawer.tsx`, `carousel.tsx`, `MapPicker.tsx`, `Form Components`, `Charts Data Visualization`, `command.tsx`, `Properties.tsx`, `class-variance-authority`, `Navigation Menu Component`, `context-menu.tsx`, `scroll-area.tsx`, `utils.ts`, `RevealOnScroll.tsx`, `Properties.tsx`, `PropertyCard.tsx`, `react`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `QuickFilterBar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._