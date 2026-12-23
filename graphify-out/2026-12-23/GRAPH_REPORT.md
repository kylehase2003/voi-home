# Graph Report - voi home website  (2026-12-22)

## Corpus Check
- 246 files · ~153,323 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1315 nodes · 3300 edges · 82 communities (61 shown, 21 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `141bca67`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PropertiesManagement.tsx
- dependencies
- constants/property.ts
- App.tsx
- StatsOverlay.tsx
- Button
- hooks/use-toast.ts
- services/index.ts
- TurkishCitizenship.tsx
- react-router-dom
- package.json
- sidebar.tsx
- Faq.tsx
- guides/index.ts
- command.tsx
- Magazine.tsx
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
- cn
- useFilterOptions.ts
- types.ts
- Contact Reply Email Function
- TypeScript Root Config
- class-variance-authority
- RichTextEditor.tsx
- Property
- municipalities.ts
- Dashboard.tsx
- navigation-menu.tsx
- Build Scripts
- drawer.tsx
- RestoreHiddenOptions.tsx
- Contact Email Function
- Voi Home — Voice
- react-i18next
- input-otp.tsx
- Partners.tsx
- react-i18next
- Properties.tsx
- CLAUDE.md
- RevealOnScroll.tsx
- accordion.tsx
- Pill Picker Component
- Vite Build Config
- OurServices.tsx
- prerender.mjs
- eslint.config.js
- ErrorBoundary.tsx
- NotFound.tsx
- indexnow.mjs
- PassportMock.tsx
- Hero Villa - Luxury Modern Villa with Infinity Pool at Sunset
- breadcrumb.tsx
- InvestmentReturns.tsx
- OG Preview Function
- avatar.tsx
- Sitemap Edge Function
- Favicon Assets
- Crawler Configuration
- OG Social Share Image (Mr. Property Brand — Outdated)
- Aspect Ratio Component
- Collapsible Component
- Tailwind Configuration
- Placeholder Image
- Project README
- 20261214120000_magazine_issues.sql
- react

## God Nodes (most connected - your core abstractions)
1. `cn()` - 237 edges
2. `react` - 107 edges
3. `lucide-react` - 83 edges
4. `react-i18next` - 74 edges
5. `Button` - 50 edges
6. `react-router-dom` - 44 edges
7. `Header()` - 31 edges
8. `RevealOnScroll()` - 31 edges
9. `App()` - 28 edges
10. `supabase` - 27 edges

## Surprising Connections (you probably didn't know these)
- `HTML Entry Point` --references--> `Voi Home Logo — Apple Touch Icon`  [EXTRACTED]
  index.html → public/apple-touch-icon.png
- `HTML Entry Point` --references--> `Voi Home Favicon 16x16`  [EXTRACTED]
  index.html → public/favicon-16x16.png
- `CategoryConfig` --references--> `Property`  [EXTRACTED]
  src/hooks/useCustomOptions.ts → src/types/property.ts
- `InvestmentReturnsProps` --references--> `Property`  [EXTRACTED]
  src/components/property/InvestmentReturns.tsx → src/types/property.ts
- `PropertyCardProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCard.tsx → src/types/property.ts

## Import Cycles
- 2-file cycle: `src/components/dashboard/DashboardSidebar.tsx -> src/pages/dashboard/Dashboard.tsx -> src/components/dashboard/DashboardSidebar.tsx`

## Communities (82 total, 21 thin omitted)

### Community 0 - "PropertiesManagement.tsx"
Cohesion: 0.05
Nodes (99): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, sonner, DeletableSelect(), DeletableSelectProps, AffectedProperty, DeleteConfirmDialog() (+91 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "constants/property.ts"
Cohesion: 0.06
Nodes (35): @radix-ui/react-popover, @radix-ui/react-slider, CustomVideoPlayerProps, PropertyFiltersProps, fmt(), LAYOUTS, Option(), OTHER_AREAS (+27 more)

### Community 3 - "App.tsx"
Cohesion: 0.07
Nodes (38): i18next, next-themes, react-dom, react-helmet-async, About, App(), Auth, BlogDetail (+30 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.29
Nodes (7): Stat, StatBand(), StatBandProps, Stat, StatsOverlay(), StatsOverlayProps, skipCountUp()

### Community 5 - "Button"
Cohesion: 0.18
Nodes (17): PartnerLogo, PartnerStrip(), PhotoScroller(), ProcessSteps(), ProcessStepsProps, Step, PropertyScrollShowcase(), FeaturedProperties() (+9 more)

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.11
Nodes (27): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+19 more)

### Community 7 - "services/index.ts"
Cohesion: 0.12
Nodes (12): ServiceCardProps, SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, ServiceDef, ServiceLang (+4 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.08
Nodes (19): AFTER, BENEFITS, C, COST_ROWS, CostEstimator(), DOCUMENTS, ELIGIBILITY, FAQ (+11 more)

### Community 9 - "react-router-dom"
Cohesion: 0.09
Nodes (26): Blog, BlogCardMinimal(), BlogCardMinimalProps, Blog, BlogCategoryPicker(), Testimonial, TestimonialBreak(), TestimonialBreakProps (+18 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (34): name, private, type, version, autoprefixer, clsx, date-fns, embla-carousel-auto-scroll (+26 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.11
Nodes (31): @radix-ui/react-tooltip, Voi Luxury Real Estate Logo (Auth Variant), DashboardSidebar(), Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter (+23 more)

### Community 12 - "Faq.tsx"
Cohesion: 0.21
Nodes (13): faqLang(), FaqList(), FaqListProps, LINK_LABEL, FaqTeaser(), TEASER_ITEMS, FAQ_DISCLAIMER, FAQ_SECTIONS (+5 more)

### Community 13 - "guides/index.ts"
Cohesion: 0.11
Nodes (13): howToBuy, offPlan, residencePermit, tapuGuide, dailyLife, europeanVsAsianSide, familyAreas, livingInIstanbul (+5 more)

### Community 14 - "command.tsx"
Cohesion: 0.11
Nodes (16): cmdk, @radix-ui/react-dialog, Command, CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem (+8 more)

### Community 15 - "Magazine.tsx"
Cohesion: 0.17
Nodes (9): Header(), DropdownMenuContent, DropdownMenuItem, Article, COPY, Folio(), Lang, Magazine() (+1 more)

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
Cohesion: 0.21
Nodes (18): lucide-react, react-router-dom, CitizenshipBanner(), ServicesIndex(), ServicesIndexProps, ServiceCard(), ServicesCta(), ServicesCtaProps (+10 more)

### Community 22 - "MapPicker.tsx"
Cohesion: 0.20
Nodes (14): leaflet, react-leaflet, isValidCoordinate(), MapPositionSyncProps, matchesExpectedRegion(), normalizeLocationKey(), parseCoordinate(), parseCoordinatesFromUrl() (+6 more)

### Community 23 - "PropertiesMap.tsx"
Cohesion: 0.13
Nodes (14): @maplibre/maplibre-gl-leaflet, OptimizedImage, OptimizedImageProps, LoadingSpinner(), LoadingSpinnerProps, compactPrice(), FitBoundsProps, groupIcon() (+6 more)

### Community 24 - "useProperties.ts"
Cohesion: 0.46
Nodes (6): getCityAliases(), normalizeLocationText(), propertyMatchesCity(), FloorPlan, NearbyPlace, PaymentPlan

### Community 25 - "Form Components"
Cohesion: 0.19
Nodes (12): @radix-ui/react-label, react-hook-form, FormControl, FormDescription, FormFieldContext, FormFieldContextValue, FormItem, FormItemContext (+4 more)

### Community 27 - "Project Setup Docs"
Cohesion: 0.17
Nodes (8): Code Quality Guidelines, Google Analytics GA4 (G-ERQ8NMYJ6P), Google Tag Manager (GTM-T2QKMTMP), HTML Entry Point, Voi Home Logo — Apple Touch Icon, Voi Home Favicon 16x16, Supabase Cloud Backend, Voi Home Setup Checklist

### Community 28 - "Charts Data Visualization"
Cohesion: 0.23
Nodes (10): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartTooltipContent, getPayloadConfigFromPayload() (+2 more)

### Community 29 - "cn"
Cohesion: 0.07
Nodes (42): @radix-ui/react-context-menu, @radix-ui/react-dropdown-menu, react-resizable-panels, AlertDialogOverlay, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel (+34 more)

### Community 30 - "useFilterOptions.ts"
Cohesion: 0.50
Nodes (3): FilterOption, FilterOptions, useFilterOptions()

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
Cohesion: 0.29
Nodes (8): class-variance-authority, @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 35 - "RichTextEditor.tsx"
Cohesion: 0.29
Nodes (6): @tiptap/extension-color, @tiptap/extension-text-style, @tiptap/react, @tiptap/starter-kit, colors, RichTextEditorProps

### Community 36 - "Property"
Cohesion: 0.13
Nodes (12): dompurify, AreaDetails(), AreaDetailsProps, constructionStatusTranslations, locationTranslations, PropertyCardMinimalProps, propertyTypeTranslations, PropertyOverview() (+4 more)

### Community 37 - "municipalities.ts"
Cohesion: 0.16
Nodes (3): PhotoScrollerProps, MUNICIPALITIES, Municipality

### Community 38 - "Dashboard.tsx"
Cohesion: 0.06
Nodes (39): open-location-code, @radix-ui/react-tabs, @supabase/supabase-js, SitemapEntry, staticEntries, today, DashboardSidebarProps, LanguageTabsProps (+31 more)

### Community 39 - "navigation-menu.tsx"
Cohesion: 0.25
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

### Community 41 - "drawer.tsx"
Cohesion: 0.22
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 42 - "RestoreHiddenOptions.tsx"
Cohesion: 0.38
Nodes (6): DEFAULT_CATEGORY_LABELS, formatStatusValue(), formatTransactionValue(), HiddenDefaults, RestoreHiddenOptions(), RestoreHiddenOptionsProps

### Community 43 - "Contact Email Function"
Cohesion: 0.43
Nodes (6): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RESEND_API_KEY, validateInput()

### Community 44 - "Voi Home — Voice"
Cohesion: 0.33
Nodes (5): Arabic and Russian, Audiences, Mechanics, Principles, Voi Home — Voice

### Community 45 - "react-i18next"
Cohesion: 0.19
Nodes (9): PassportMock(), Footer(), MapSection(), RevealOnScroll(), SEOHead(), Blogs(), Partner, TeamMember (+1 more)

### Community 46 - "input-otp.tsx"
Cohesion: 0.33
Nodes (5): input-otp, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

### Community 47 - "Partners.tsx"
Cohesion: 0.09
Nodes (27): MultiSelectCheckbox(), MultiSelectCheckboxProps, MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps (+19 more)

### Community 48 - "react-i18next"
Cohesion: 0.14
Nodes (9): react-i18next, FeatureRowProps, FounderProfileProps, ServiceRow, ServicesRowsProps, LanguageSwitcher(), LanguageSwitcherProps, ComingSoon() (+1 more)

### Community 49 - "Properties.tsx"
Cohesion: 0.15
Nodes (13): react-day-picker, ButtonProps, buttonVariants, Calendar(), CalendarProps, Pagination(), PaginationContent, PaginationEllipsis() (+5 more)

### Community 51 - "RevealOnScroll.tsx"
Cohesion: 0.14
Nodes (14): AboutHero(), AboutHeroProps, ManifestoItem, ManifestoList(), ManifestoListProps, StoryScroll(), StoryScrollProps, TeamSection() (+6 more)

### Community 52 - "accordion.tsx"
Cohesion: 0.40
Nodes (4): @radix-ui/react-accordion, AccordionContent, AccordionItem, AccordionTrigger

### Community 53 - "Pill Picker Component"
Cohesion: 0.50
Nodes (4): pillClass(), PillOption, PillPicker(), PillPickerProps

### Community 54 - "Vite Build Config"
Cohesion: 0.50
Nodes (3): lovable-tagger, vite, @vitejs/plugin-react-swc

### Community 55 - "OurServices.tsx"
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

### Community 63 - "breadcrumb.tsx"
Cohesion: 0.22
Nodes (8): @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 67 - "avatar.tsx"
Cohesion: 0.40
Nodes (4): @radix-ui/react-avatar, Avatar, AvatarFallback, AvatarImage

### Community 89 - "react"
Cohesion: 0.08
Nodes (15): @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, react, CustomCursor(), StatementSectionProps, HoverCardContent (+7 more)

## Knowledge Gaps
- **31 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 537 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `PropertiesManagement.tsx`, `constants/property.ts`, `App.tsx`, `StatsOverlay.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `react-router-dom`, `package.json`, `sidebar.tsx`, `Faq.tsx`, `command.tsx`, `Magazine.tsx`, `carousel.tsx`, `Button`, `MapPicker.tsx`, `PropertiesMap.tsx`, `useProperties.ts`, `Form Components`, `ShatterHero.tsx`, `Charts Data Visualization`, `cn`, `useFilterOptions.ts`, `class-variance-authority`, `RichTextEditor.tsx`, `Property`, `municipalities.ts`, `Dashboard.tsx`, `navigation-menu.tsx`, `drawer.tsx`, `react-i18next`, `input-otp.tsx`, `Partners.tsx`, `react-i18next`, `Properties.tsx`, `RevealOnScroll.tsx`, `accordion.tsx`, `ErrorBoundary.tsx`, `NotFound.tsx`, `breadcrumb.tsx`, `InvestmentReturns.tsx`, `avatar.tsx`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PropertiesManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05137844611528822 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `PropertiesManagement.tsx`, `constants/property.ts`, `App.tsx`, `Button`, `hooks/use-toast.ts`, `services/index.ts`, `TurkishCitizenship.tsx`, `react-router-dom`, `package.json`, `sidebar.tsx`, `Faq.tsx`, `command.tsx`, `Magazine.tsx`, `carousel.tsx`, `MapPicker.tsx`, `PropertiesMap.tsx`, `ShatterHero.tsx`, `cn`, `RichTextEditor.tsx`, `Property`, `municipalities.ts`, `Dashboard.tsx`, `navigation-menu.tsx`, `RestoreHiddenOptions.tsx`, `react-i18next`, `input-otp.tsx`, `Partners.tsx`, `react-i18next`, `Properties.tsx`, `accordion.tsx`, `ErrorBoundary.tsx`, `NotFound.tsx`, `breadcrumb.tsx`, `react`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `constants/property.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.056025369978858354 - nodes in this community are weakly interconnected._