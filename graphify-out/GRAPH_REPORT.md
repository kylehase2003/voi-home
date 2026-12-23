# Graph Report - voi home website  (2026-12-23)

## Corpus Check
- 246 files · ~153,667 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1316 nodes · 3302 edges · 81 communities (61 shown, 20 thin omitted)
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
- Experience.tsx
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
- QuickFilterBar.tsx
- types.ts
- Contact Reply Email Function
- TypeScript Root Config
- generate-sitemap.ts
- RichTextEditor.tsx
- lucide-react
- municipalities.ts
- Dashboard.tsx
- navigation-menu.tsx
- Build Scripts
- useCustomOptions.ts
- RestoreHiddenOptions.tsx
- Contact Email Function
- Voi Home — Voice
- SEOHead.tsx
- input-otp.tsx
- MultiSelectCheckbox.tsx
- CustomVideoPlayer.tsx
- StatementSection.tsx
- CLAUDE.md
- react-i18next
- FaqList.tsx
- Pill Picker Component
- Vite Build Config
- OurServices.tsx
- prerender.mjs
- eslint.config.js
- ErrorBoundary.tsx
- config.ts
- indexnow.mjs
- PassportMock.tsx
- Hero Villa - Luxury Modern Villa with Infinity Pool at Sunset
- breadcrumb.tsx
- Property
- OG Preview Function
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
- `Props` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyQuickView.tsx → src/types/property.ts
- `PropertyCardProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCard.tsx → src/types/property.ts
- `Services()` --calls--> `FaqTeaser()`  [EXTRACTED]
  src/pages/Services.tsx → src/components/faq/FaqTeaser.tsx

## Import Cycles
- 2-file cycle: `src/components/dashboard/DashboardSidebar.tsx -> src/pages/dashboard/Dashboard.tsx -> src/components/dashboard/DashboardSidebar.tsx`

## Communities (81 total, 20 thin omitted)

### Community 0 - "PropertiesManagement.tsx"
Cohesion: 0.06
Nodes (91): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, sonner, DeletableSelect(), DeletableSelectProps, AffectedProperty, DeleteConfirmDialog() (+83 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "constants/property.ts"
Cohesion: 0.11
Nodes (16): ALANYA_DISTRICTS, ANKARA_DISTRICTS, ANTALYA_DISTRICTS, BENEFIT_OPTIONS, BODRUM_DISTRICTS, BURSA_DISTRICTS, CONSTRUCTION_STATUSES, DEFAULT_FEATURES (+8 more)

### Community 3 - "App.tsx"
Cohesion: 0.07
Nodes (39): next-themes, react-dom, react-helmet-async, About, App(), Auth, BlogDetail, Blogs (+31 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.29
Nodes (7): Stat, StatBand(), StatBandProps, Stat, StatsOverlay(), StatsOverlayProps, skipCountUp()

### Community 5 - "Experience.tsx"
Cohesion: 0.19
Nodes (11): PartnerLogo, PartnerStrip(), PhotoScroller(), ProcessSteps(), ProcessStepsProps, Step, ServicesIndex(), ServicesIndexProps (+3 more)

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.06
Nodes (49): @radix-ui/react-toast, MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps, constructionStatusTranslations (+41 more)

### Community 7 - "services/index.ts"
Cohesion: 0.12
Nodes (12): ServiceCardProps, SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, ServiceDef, ServiceLang (+4 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.08
Nodes (19): AFTER, BENEFITS, C, COST_ROWS, CostEstimator(), DOCUMENTS, ELIGIBILITY, FAQ (+11 more)

### Community 9 - "react-router-dom"
Cohesion: 0.15
Nodes (15): react-router-dom, Blog, BlogCategoryPicker(), NotFoundState(), findGuide(), GUIDES, mergeWithGuides(), DISTRICT_GUIDE_CATEGORY (+7 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (35): name, private, type, version, autoprefixer, clsx, date-fns, embla-carousel-auto-scroll (+27 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.12
Nodes (29): @radix-ui/react-tooltip, DashboardSidebar(), Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup (+21 more)

### Community 12 - "Faq.tsx"
Cohesion: 0.28
Nodes (7): FaqTeaser(), TEASER_ITEMS, FAQ_DISCLAIMER, FAQ_SECTIONS, FAQ_TEASER_NUMBERS, FaqLinkKind, FaqSection

### Community 13 - "guides/index.ts"
Cohesion: 0.11
Nodes (13): howToBuy, offPlan, residencePermit, tapuGuide, dailyLife, europeanVsAsianSide, familyAreas, livingInIstanbul (+5 more)

### Community 14 - "command.tsx"
Cohesion: 0.08
Nodes (24): class-variance-authority, cmdk, @radix-ui/react-dialog, @radix-ui/react-toggle, @radix-ui/react-toggle-group, Command, CommandDialogProps, CommandEmpty (+16 more)

### Community 15 - "Magazine.tsx"
Cohesion: 0.14
Nodes (14): Header(), DropdownMenuContent, DropdownMenuItem, SheetContent, SheetHeader(), SheetTitle, useFilterOptions(), Article (+6 more)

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
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 21 - "Button"
Cohesion: 0.19
Nodes (18): CitizenshipBanner(), PassportMock(), Footer(), ServiceCard(), ServicesCta(), ServicesCtaProps, findService(), getServiceContent() (+10 more)

### Community 22 - "MapPicker.tsx"
Cohesion: 0.12
Nodes (22): leaflet, open-location-code, react-leaflet, DEFAULT_CENTER, isFullPlusCode(), isValidPlusCode(), MapPicker(), MapPickerProps (+14 more)

### Community 23 - "PropertiesMap.tsx"
Cohesion: 0.17
Nodes (11): @maplibre/maplibre-gl-leaflet, LoadingSpinner(), LoadingSpinnerProps, compactPrice(), FitBoundsProps, groupIcon(), MAP_STYLES, MapStyle (+3 more)

### Community 24 - "useProperties.ts"
Cohesion: 0.29
Nodes (10): PropertyFiltersProps, Props, getDistrictsForCity(), getCityAliases(), normalizeLocationText(), propertyMatchesCity(), FloorPlan, NearbyPlace (+2 more)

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

### Community 29 - "cn"
Cohesion: 0.05
Nodes (57): @radix-ui/react-context-menu, react-resizable-panels, vaul, AlertDialogOverlay, ButtonProps, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem (+49 more)

### Community 30 - "QuickFilterBar.tsx"
Cohesion: 0.15
Nodes (13): @radix-ui/react-popover, fmt(), LAYOUTS, Option(), OTHER_AREAS, Pill(), POPULAR_AREAS, PRICE_MARKS (+5 more)

### Community 31 - "types.ts"
Cohesion: 0.18
Nodes (10): CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, Json, Tables (+2 more)

### Community 32 - "Contact Reply Email Function"
Cohesion: 0.24
Nodes (10): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RequestBody, RESEND_API_KEY, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (+2 more)

### Community 33 - "TypeScript Root Config"
Cohesion: 0.18
Nodes (10): compilerOptions, allowJs, noImplicitAny, noUnusedLocals, noUnusedParameters, paths, skipLibCheck, strictNullChecks (+2 more)

### Community 34 - "generate-sitemap.ts"
Cohesion: 0.22
Nodes (4): @supabase/supabase-js, SitemapEntry, staticEntries, today

### Community 35 - "RichTextEditor.tsx"
Cohesion: 0.29
Nodes (6): @tiptap/extension-color, @tiptap/extension-text-style, @tiptap/react, @tiptap/starter-kit, colors, RichTextEditorProps

### Community 36 - "lucide-react"
Cohesion: 0.10
Nodes (23): dompurify, lucide-react, Blog, BlogCardMinimal(), BlogCardMinimalProps, Testimonial, TestimonialBreak(), TestimonialBreakProps (+15 more)

### Community 37 - "municipalities.ts"
Cohesion: 0.15
Nodes (3): PhotoScrollerProps, MUNICIPALITIES, Municipality

### Community 38 - "Dashboard.tsx"
Cohesion: 0.09
Nodes (29): @radix-ui/react-tabs, zod, Voi Luxury Real Estate Logo (Auth Variant), DashboardSidebarProps, LanguageTabsProps, LanguageSwitcher(), SidebarProvider, SidebarTrigger (+21 more)

### Community 39 - "navigation-menu.tsx"
Cohesion: 0.25
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

### Community 41 - "useCustomOptions.ts"
Cohesion: 0.25
Nodes (8): AffectedProperty, CATEGORY_CONFIGS, DEFAULT_OPTIONS, DeleteConfirmation, mapStorageKeyToCategory(), OptionsState, STORAGE_KEYS, useCustomOptions()

### Community 42 - "RestoreHiddenOptions.tsx"
Cohesion: 0.38
Nodes (6): DEFAULT_CATEGORY_LABELS, formatStatusValue(), formatTransactionValue(), HiddenDefaults, RestoreHiddenOptions(), RestoreHiddenOptionsProps

### Community 43 - "Contact Email Function"
Cohesion: 0.43
Nodes (6): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RESEND_API_KEY, validateInput()

### Community 44 - "Voi Home — Voice"
Cohesion: 0.33
Nodes (5): Arabic and Russian, Audiences, Mechanics, Principles, Voi Home — Voice

### Community 45 - "SEOHead.tsx"
Cohesion: 0.16
Nodes (8): MapSection(), absolute(), Crumb, ORG_ID, SEOHead(), SEOHeadProps, SITE_URL, TeamMember

### Community 46 - "input-otp.tsx"
Cohesion: 0.33
Nodes (5): input-otp, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

### Community 47 - "MultiSelectCheckbox.tsx"
Cohesion: 0.38
Nodes (5): MultiSelectCheckbox(), MultiSelectCheckboxProps, Badge(), BadgeProps, badgeVariants

### Community 48 - "CustomVideoPlayer.tsx"
Cohesion: 0.40
Nodes (3): @radix-ui/react-slider, CustomVideoPlayerProps, Slider

### Community 51 - "react-i18next"
Cohesion: 0.08
Nodes (29): react-i18next, AboutHero(), AboutHeroProps, FeatureRowProps, FounderProfileProps, ManifestoItem, ManifestoList(), ManifestoListProps (+21 more)

### Community 52 - "FaqList.tsx"
Cohesion: 0.24
Nodes (10): @radix-ui/react-accordion, faqLang(), FaqList(), FaqListProps, LINK_LABEL, AccordionContent, AccordionItem, AccordionTrigger (+2 more)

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

### Community 64 - "Property"
Cohesion: 0.18
Nodes (11): AreaDetails(), AreaDetailsProps, InvestmentReturns(), InvestmentReturnsProps, PropertyCardMinimalProps, PropertyOverview(), PropertyOverviewProps, CategoryConfig (+3 more)

### Community 89 - "react"
Cohesion: 0.09
Nodes (17): @radix-ui/react-avatar, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, react, CustomCursor(), Avatar (+9 more)

## Knowledge Gaps
- **31 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 537 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `PropertiesManagement.tsx`, `App.tsx`, `StatsOverlay.tsx`, `Experience.tsx`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `react-router-dom`, `package.json`, `sidebar.tsx`, `command.tsx`, `Magazine.tsx`, `carousel.tsx`, `MapPicker.tsx`, `PropertiesMap.tsx`, `useProperties.ts`, `Form Components`, `ShatterHero.tsx`, `Charts Data Visualization`, `cn`, `QuickFilterBar.tsx`, `RichTextEditor.tsx`, `lucide-react`, `Dashboard.tsx`, `navigation-menu.tsx`, `useCustomOptions.ts`, `SEOHead.tsx`, `input-otp.tsx`, `MultiSelectCheckbox.tsx`, `CustomVideoPlayer.tsx`, `StatementSection.tsx`, `react-i18next`, `FaqList.tsx`, `ErrorBoundary.tsx`, `breadcrumb.tsx`, `Property`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PropertiesManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.056129032258064517 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `PropertiesManagement.tsx`, `App.tsx`, `Experience.tsx`, `hooks/use-toast.ts`, `services/index.ts`, `TurkishCitizenship.tsx`, `react-router-dom`, `package.json`, `sidebar.tsx`, `Faq.tsx`, `command.tsx`, `Magazine.tsx`, `carousel.tsx`, `Button`, `MapPicker.tsx`, `PropertiesMap.tsx`, `ShatterHero.tsx`, `cn`, `QuickFilterBar.tsx`, `RichTextEditor.tsx`, `Dashboard.tsx`, `navigation-menu.tsx`, `RestoreHiddenOptions.tsx`, `SEOHead.tsx`, `input-otp.tsx`, `MultiSelectCheckbox.tsx`, `CustomVideoPlayer.tsx`, `StatementSection.tsx`, `react-i18next`, `FaqList.tsx`, `ErrorBoundary.tsx`, `breadcrumb.tsx`, `Property`, `react`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `constants/property.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._