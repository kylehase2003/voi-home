# Graph Report - voi home website  (2026-12-24)

## Corpus Check
- 247 files · ~155,224 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1323 nodes · 3347 edges · 86 communities (63 shown, 23 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `02492c09`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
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
- SEOHead.tsx
- guides/index.ts
- command.tsx
- Magazine.tsx
- TypeScript App Config
- Dev Tool Dependencies
- Shadcn UI Config
- TypeScript Node Config
- PropertyDetail.tsx
- Button
- PropertyMap.tsx
- drawer.tsx
- input-otp.tsx
- Form Components
- react
- Project Setup Docs
- Charts Data Visualization
- cn
- Partners.tsx
- types.ts
- Contact Reply Email Function
- TypeScript Root Config
- CustomVideoPlayer.tsx
- RichTextEditor.tsx
- NotFound.tsx
- constants/property.ts
- Dashboard.tsx
- navigation-menu.tsx
- Build Scripts
- resizable.tsx
- RestoreHiddenOptions.tsx
- Contact Email Function
- Voi Home — Voice
- PropertiesMap.tsx
- Property
- MapPicker.tsx
- pagination.tsx
- PropertyFilters.tsx
- CLAUDE.md
- react-i18next
- municipalities.ts
- Pill Picker Component
- Vite Build Config
- OurServices.tsx
- prerender.mjs
- eslint.config.js
- ErrorBoundary.tsx
- breadcrumb.tsx
- indexnow.mjs
- main.tsx
- Hero Villa - Luxury Modern Villa with Infinity Pool at Sunset
- StatementSection.tsx
- useProperties.ts
- OG Preview Function
- YouTubeFacade.tsx
- PropertyCardMinimal.tsx
- Sitemap Edge Function
- MagazineArchive.tsx
- PropertyCard.tsx
- useIsMobile
- Favicon Assets
- Crawler Configuration
- OG Social Share Image (Mr. Property Brand — Outdated)
- Aspect Ratio Component
- Collapsible Component
- Tailwind Configuration
- Placeholder Image
- Project README
- 20261214120000_magazine_issues.sql
- utils.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 237 edges
2. `react` - 107 edges
3. `lucide-react` - 84 edges
4. `react-i18next` - 75 edges
5. `Button` - 51 edges
6. `react-router-dom` - 45 edges
7. `RevealOnScroll()` - 32 edges
8. `Header()` - 31 edges
9. `App()` - 29 edges
10. `supabase` - 27 edges

## Surprising Connections (you probably didn't know these)
- `HTML Entry Point` --references--> `Voi Home Logo — Apple Touch Icon`  [EXTRACTED]
  index.html → public/apple-touch-icon.png
- `HTML Entry Point` --references--> `Voi Home Favicon 16x16`  [EXTRACTED]
  index.html → public/favicon-16x16.png
- `PropertyCardMinimalProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCardMinimal.tsx → src/types/property.ts
- `PropertyDetail()` --calls--> `AreaDetails()`  [EXTRACTED]
  src/pages/PropertyDetail.tsx → src/components/property/AreaDetails.tsx
- `PropertyDetail()` --calls--> `InvestmentReturns()`  [EXTRACTED]
  src/pages/PropertyDetail.tsx → src/components/property/InvestmentReturns.tsx

## Import Cycles
- 2-file cycle: `src/components/dashboard/DashboardSidebar.tsx -> src/pages/dashboard/Dashboard.tsx -> src/components/dashboard/DashboardSidebar.tsx`

## Communities (86 total, 23 thin omitted)

### Community 0 - "react"
Cohesion: 0.05
Nodes (97): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, react, sonner, DeletableSelect(), DeletableSelectProps, AffectedProperty (+89 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "constants/property.ts"
Cohesion: 0.18
Nodes (11): fmt(), LAYOUTS, Option(), OTHER_AREAS, Pill(), POPULAR_AREAS, PRICE_MARKS, PRICE_MAX (+3 more)

### Community 3 - "App.tsx"
Cohesion: 0.06
Nodes (41): next-themes, @supabase/supabase-js, zod, SitemapEntry, staticEntries, today, About, App() (+33 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.29
Nodes (7): Stat, StatBand(), StatBandProps, Stat, StatsOverlay(), StatsOverlayProps, skipCountUp()

### Community 5 - "Button"
Cohesion: 0.17
Nodes (16): Blog, BlogCategoryPicker(), PartnerLogo, PartnerStrip(), PhotoScroller(), ProcessSteps(), ProcessStepsProps, Step (+8 more)

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.06
Nodes (44): @radix-ui/react-toast, MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps, PropertyCard() (+36 more)

### Community 7 - "services/index.ts"
Cohesion: 0.12
Nodes (12): ServiceCardProps, SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, ServiceDef, ServiceLang (+4 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.05
Nodes (37): @radix-ui/react-accordion, PASSPORT_CREDIT, faqLang(), FaqList(), FaqListProps, LINK_LABEL, FaqTeaser(), TEASER_ITEMS (+29 more)

### Community 9 - "react-router-dom"
Cohesion: 0.14
Nodes (17): react-helmet-async, absolute(), Crumb, ORG_ID, SEOHeadProps, SITE_URL, findGuide(), GUIDES (+9 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (31): name, private, type, version, autoprefixer, date-fns, embla-carousel-auto-scroll, eslint (+23 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.12
Nodes (28): DashboardSidebar(), Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction (+20 more)

### Community 12 - "SEOHead.tsx"
Cohesion: 0.14
Nodes (14): react-i18next, Voi Logo (White/Light Variant, PNG), Voi Logo (White Variant, PNG), PassportMock(), Footer(), TikTokIcon(), TikTokIconProps, MapSection() (+6 more)

### Community 13 - "guides/index.ts"
Cohesion: 0.11
Nodes (13): howToBuy, offPlan, residencePermit, tapuGuide, dailyLife, europeanVsAsianSide, familyAreas, livingInIstanbul (+5 more)

### Community 14 - "command.tsx"
Cohesion: 0.08
Nodes (24): class-variance-authority, cmdk, @radix-ui/react-dialog, @radix-ui/react-toggle, @radix-ui/react-toggle-group, Command, CommandDialogProps, CommandEmpty (+16 more)

### Community 15 - "Magazine.tsx"
Cohesion: 0.13
Nodes (15): Header(), LanguageSwitcherProps, DropdownMenuContent, DropdownMenuItem, SheetContent, SheetHeader(), SheetTitle, useFilterOptions() (+7 more)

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

### Community 20 - "PropertyDetail.tsx"
Cohesion: 0.18
Nodes (20): embla-carousel-react, FAQItem, PropertyFAQ(), Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps (+12 more)

### Community 21 - "Button"
Cohesion: 0.18
Nodes (20): lucide-react, react-router-dom, CitizenshipBanner(), ServicesIndex(), ServicesIndexProps, ServiceCard(), ServicesCta(), ServicesCtaProps (+12 more)

### Community 22 - "PropertyMap.tsx"
Cohesion: 0.22
Nodes (13): react-leaflet, isValidCoordinate(), MapPositionSyncProps, matchesExpectedRegion(), normalizeLocationKey(), parseCoordinate(), parseCoordinatesFromUrl(), ParsedCoordinates (+5 more)

### Community 23 - "drawer.tsx"
Cohesion: 0.22
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 24 - "input-otp.tsx"
Cohesion: 0.33
Nodes (5): input-otp, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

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
Cohesion: 0.06
Nodes (47): @radix-ui/react-avatar, @radix-ui/react-context-menu, @radix-ui/react-dropdown-menu, @radix-ui/react-menubar, @radix-ui/react-scroll-area, AlertDialogOverlay, Avatar, AvatarFallback (+39 more)

### Community 30 - "Partners.tsx"
Cohesion: 0.15
Nodes (12): dompurify, Blog, BlogCardMinimal(), BlogCardMinimalProps, Testimonial, TestimonialBreak(), TestimonialBreakProps, PropertyQuickView() (+4 more)

### Community 31 - "types.ts"
Cohesion: 0.18
Nodes (10): CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, Json, Tables (+2 more)

### Community 32 - "Contact Reply Email Function"
Cohesion: 0.24
Nodes (10): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RequestBody, RESEND_API_KEY, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (+2 more)

### Community 33 - "TypeScript Root Config"
Cohesion: 0.18
Nodes (10): compilerOptions, allowJs, noImplicitAny, noUnusedLocals, noUnusedParameters, paths, skipLibCheck, strictNullChecks (+2 more)

### Community 34 - "CustomVideoPlayer.tsx"
Cohesion: 0.40
Nodes (3): @radix-ui/react-slider, CustomVideoPlayerProps, Slider

### Community 35 - "RichTextEditor.tsx"
Cohesion: 0.29
Nodes (6): @tiptap/extension-color, @tiptap/extension-text-style, @tiptap/react, @tiptap/starter-kit, colors, RichTextEditorProps

### Community 37 - "constants/property.ts"
Cohesion: 0.11
Nodes (16): ALANYA_DISTRICTS, ANKARA_DISTRICTS, ANTALYA_DISTRICTS, BENEFIT_OPTIONS, BODRUM_DISTRICTS, BURSA_DISTRICTS, CONSTRUCTION_STATUSES, DEFAULT_FEATURES (+8 more)

### Community 38 - "Dashboard.tsx"
Cohesion: 0.13
Nodes (20): DashboardSidebarProps, LanguageSwitcher(), SidebarProvider, SidebarTrigger, TabsContent, useAuth(), BlogsManagement(), Dashboard() (+12 more)

### Community 39 - "navigation-menu.tsx"
Cohesion: 0.25
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

### Community 41 - "resizable.tsx"
Cohesion: 0.50
Nodes (3): react-resizable-panels, ResizableHandle(), ResizablePanelGroup()

### Community 42 - "RestoreHiddenOptions.tsx"
Cohesion: 0.38
Nodes (6): DEFAULT_CATEGORY_LABELS, formatStatusValue(), formatTransactionValue(), HiddenDefaults, RestoreHiddenOptions(), RestoreHiddenOptionsProps

### Community 43 - "Contact Email Function"
Cohesion: 0.43
Nodes (6): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RESEND_API_KEY, validateInput()

### Community 44 - "Voi Home — Voice"
Cohesion: 0.33
Nodes (5): Arabic and Russian, Audiences, Mechanics, Principles, Voi Home — Voice

### Community 45 - "PropertiesMap.tsx"
Cohesion: 0.16
Nodes (12): @maplibre/maplibre-gl-leaflet, LoadingSpinner(), LoadingSpinnerProps, compactPrice(), FitBoundsProps, groupIcon(), MAP_STYLES, MapStyle (+4 more)

### Community 46 - "Property"
Cohesion: 0.19
Nodes (11): AreaDetails(), AreaDetailsProps, InvestmentReturns(), InvestmentReturnsProps, PropertyOverview(), PropertyOverviewProps, SortableRowProps, FloorPlan (+3 more)

### Community 47 - "MapPicker.tsx"
Cohesion: 0.20
Nodes (12): leaflet, open-location-code, @radix-ui/react-tabs, DEFAULT_CENTER, isFullPlusCode(), isValidPlusCode(), MapPicker(), MapPickerProps (+4 more)

### Community 48 - "pagination.tsx"
Cohesion: 0.20
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 49 - "PropertyFilters.tsx"
Cohesion: 0.22
Nodes (7): @radix-ui/react-checkbox, FilterOption, PropertyFiltersProps, Props, Checkbox, COUNTRIES, PropertyFilters

### Community 51 - "react-i18next"
Cohesion: 0.10
Nodes (19): AboutHero(), AboutHeroProps, FeatureRowProps, FounderProfileProps, ManifestoItem, ManifestoList(), ManifestoListProps, ServiceRow (+11 more)

### Community 52 - "municipalities.ts"
Cohesion: 0.16
Nodes (3): PhotoScrollerProps, MUNICIPALITIES, Municipality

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

### Community 59 - "breadcrumb.tsx"
Cohesion: 0.22
Nodes (8): @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 60 - "indexnow.mjs"
Cohesion: 0.22
Nodes (9): changed, current, expectedSitemap, fileFor(), key, previous, removed, signature() (+1 more)

### Community 64 - "useProperties.ts"
Cohesion: 0.60
Nodes (5): getDistrictsForCity(), TURKIYE_CITIES, getCityAliases(), normalizeLocationText(), propertyMatchesCity()

### Community 67 - "PropertyCardMinimal.tsx"
Cohesion: 0.27
Nodes (8): OptimizedImage, OptimizedImageProps, CardGallery(), constructionStatusTranslations, locationTranslations, PropertyCardMinimal(), PropertyCardMinimalProps, propertyTypeTranslations

### Community 69 - "MagazineArchive.tsx"
Cohesion: 0.43
Nodes (6): issueLabel(), Barcode(), COPY, Cover(), CoverProps, MagazineArchive()

### Community 70 - "PropertyCard.tsx"
Cohesion: 0.29
Nodes (5): constructionStatusTranslations, locationTranslations, PropertyCardProps, propertyTypeTranslations, statusTranslations

### Community 89 - "utils.ts"
Cohesion: 0.11
Nodes (16): clsx, @radix-ui/react-hover-card, @radix-ui/react-popover, @radix-ui/react-progress, @radix-ui/react-radio-group, tailwind-merge, MultiSelectCheckbox(), MultiSelectCheckboxProps (+8 more)

## Knowledge Gaps
- **31 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 538 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `App.tsx`, `StatsOverlay.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `react-router-dom`, `package.json`, `sidebar.tsx`, `SEOHead.tsx`, `command.tsx`, `Magazine.tsx`, `PropertyDetail.tsx`, `Button`, `PropertyMap.tsx`, `drawer.tsx`, `input-otp.tsx`, `Form Components`, `react`, `Charts Data Visualization`, `cn`, `Partners.tsx`, `CustomVideoPlayer.tsx`, `RichTextEditor.tsx`, `NotFound.tsx`, `Dashboard.tsx`, `navigation-menu.tsx`, `PropertiesMap.tsx`, `Property`, `MapPicker.tsx`, `pagination.tsx`, `PropertyFilters.tsx`, `react-i18next`, `municipalities.ts`, `ErrorBoundary.tsx`, `breadcrumb.tsx`, `StatementSection.tsx`, `useProperties.ts`, `YouTubeFacade.tsx`, `PropertyCardMinimal.tsx`, `useIsMobile`, `utils.ts`?**
  _High betweenness centrality (0.204) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05092276144907724 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `react`, `constants/property.ts`, `App.tsx`, `Button`, `hooks/use-toast.ts`, `services/index.ts`, `TurkishCitizenship.tsx`, `react-router-dom`, `package.json`, `sidebar.tsx`, `SEOHead.tsx`, `command.tsx`, `Magazine.tsx`, `PropertyDetail.tsx`, `PropertyMap.tsx`, `input-otp.tsx`, `react`, `cn`, `Partners.tsx`, `CustomVideoPlayer.tsx`, `RichTextEditor.tsx`, `NotFound.tsx`, `Dashboard.tsx`, `navigation-menu.tsx`, `resizable.tsx`, `RestoreHiddenOptions.tsx`, `PropertiesMap.tsx`, `Property`, `MapPicker.tsx`, `pagination.tsx`, `PropertyFilters.tsx`, `municipalities.ts`, `ErrorBoundary.tsx`, `breadcrumb.tsx`, `YouTubeFacade.tsx`, `PropertyCardMinimal.tsx`, `MagazineArchive.tsx`, `PropertyCard.tsx`, `utils.ts`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05723905723905724 - nodes in this community are weakly interconnected._