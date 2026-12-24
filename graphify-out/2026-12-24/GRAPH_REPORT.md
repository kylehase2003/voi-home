# Graph Report - voi home website  (2026-12-24)

## Corpus Check
- 249 files · ~158,380 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1359 nodes · 3409 edges · 93 communities (72 shown, 21 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fa5c2d13`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- BlogsManagement.tsx
- dependencies
- QuickFilterBar.tsx
- App.tsx
- StatsOverlay.tsx
- municipalities.ts
- hooks/use-toast.ts
- services/index.ts
- TurkishCitizenship.tsx
- client.ts
- package.json
- sidebar.tsx
- LanguageTabs.tsx
- guides/index.ts
- command.tsx
- SEOHead.tsx
- TypeScript App Config
- Dev Tool Dependencies
- Shadcn UI Config
- TypeScript Node Config
- PropertyDetail.tsx
- Button
- PropertyMap.tsx
- drawer.tsx
- PropertiesManagement.tsx
- Form Components
- react
- Project Setup Docs
- Charts Data Visualization
- cn
- Partners.tsx
- types.ts
- Contact Reply Email Function
- TypeScript Root Config
- DesignStudio.tsx
- RichTextEditor.tsx
- MagazineManagement.tsx
- constants/property.ts
- Header.tsx
- navigation-menu.tsx
- Build Scripts
- MapPicker.tsx
- RestoreHiddenOptions.tsx
- Contact Email Function
- Voi Home — Voice
- PropertiesMap.tsx
- Property
- react-router-dom
- pagination.tsx
- Button
- CLAUDE.md
- react-i18next
- MagazineArchive.tsx
- Pill Picker Component
- Vite Build Config
- OurServices.tsx
- prerender.mjs
- eslint.config.js
- ErrorBoundary.tsx
- utils.ts
- indexnow.mjs
- dropdown-menu.tsx
- Hero Villa - Luxury Modern Villa with Infinity Pool at Sunset
- SEOHead.tsx
- Faq.tsx
- OG Preview Function
- StatementSection.tsx
- ShatterHero.tsx
- Sitemap Edge Function
- FaqList.tsx
- useProperties.ts
- avatar.tsx
- Favicon Assets
- Crawler Configuration
- OG Social Share Image (Mr. Property Brand — Outdated)
- Aspect Ratio Component
- Collapsible Component
- Tailwind Configuration
- Placeholder Image
- Project README
- generate-sitemap.ts
- dialog.tsx
- 20261214120000_magazine_issues.sql
- scroll-area.tsx
- radio-group.tsx
- class-variance-authority
- faq/index.ts
- PassportMock.tsx
- YouTubeFacade.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 237 edges
2. `react` - 109 edges
3. `lucide-react` - 86 edges
4. `react-i18next` - 77 edges
5. `Button` - 51 edges
6. `react-router-dom` - 46 edges
7. `RevealOnScroll()` - 33 edges
8. `Header()` - 31 edges
9. `App()` - 29 edges
10. `supabase` - 28 edges

## Surprising Connections (you probably didn't know these)
- `HTML Entry Point` --references--> `Voi Home Logo — Apple Touch Icon`  [EXTRACTED]
  index.html → public/apple-touch-icon.png
- `HTML Entry Point` --references--> `Voi Home Favicon 16x16`  [EXTRACTED]
  index.html → public/favicon-16x16.png
- `PropertyCardProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCard.tsx → src/types/property.ts
- `PropertyCardMinimalProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCardMinimal.tsx → src/types/property.ts
- `Props` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyQuickView.tsx → src/types/property.ts

## Import Cycles
- 2-file cycle: `src/components/dashboard/DashboardSidebar.tsx -> src/pages/dashboard/Dashboard.tsx -> src/components/dashboard/DashboardSidebar.tsx`

## Communities (93 total, 21 thin omitted)

### Community 0 - "BlogsManagement.tsx"
Cohesion: 0.15
Nodes (23): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, sonner, ImageUpload(), ImageUploadProps, DialogHeader(), Label (+15 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "QuickFilterBar.tsx"
Cohesion: 0.11
Nodes (18): @radix-ui/react-popover, @radix-ui/react-slider, CustomVideoPlayerProps, PropertyFiltersProps, fmt(), LAYOUTS, Option(), OTHER_AREAS (+10 more)

### Community 3 - "App.tsx"
Cohesion: 0.08
Nodes (32): i18next, next-themes, react-dom, About, App(), Auth, BlogDetail, Blogs (+24 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.29
Nodes (7): Stat, StatBand(), StatBandProps, Stat, StatsOverlay(), StatsOverlayProps, skipCountUp()

### Community 5 - "municipalities.ts"
Cohesion: 0.15
Nodes (3): PhotoScrollerProps, MUNICIPALITIES, Municipality

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.06
Nodes (44): @radix-ui/react-toast, MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps, PropertyCard() (+36 more)

### Community 7 - "services/index.ts"
Cohesion: 0.12
Nodes (12): ServiceCardProps, SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, ServiceDef, ServiceLang (+4 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.08
Nodes (19): AFTER, BENEFITS, C, COST_ROWS, CostEstimator(), DOCUMENTS, ELIGIBILITY, FAQ (+11 more)

### Community 9 - "client.ts"
Cohesion: 0.18
Nodes (9): MultiImageUpload(), MultiImageUploadProps, SortableImageProps, PartnerLogo, PartnerStrip(), FilterOption, FilterOptions, supabase (+1 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (31): name, private, type, version, autoprefixer, date-fns, embla-carousel-auto-scroll, eslint (+23 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.07
Nodes (51): zod, Voi Luxury Real Estate Logo (Auth Variant), CustomCursor(), DashboardSidebar(), DashboardSidebarProps, LanguageSwitcher(), MaintenanceCheck(), MaintenanceCheckProps (+43 more)

### Community 12 - "LanguageTabs.tsx"
Cohesion: 0.27
Nodes (7): LanguageTabs(), LanguageTabsProps, MultiSelectCheckbox(), MultiSelectCheckboxProps, Badge(), BadgeProps, badgeVariants

### Community 13 - "guides/index.ts"
Cohesion: 0.11
Nodes (13): howToBuy, offPlan, residencePermit, tapuGuide, dailyLife, europeanVsAsianSide, familyAreas, livingInIstanbul (+5 more)

### Community 14 - "command.tsx"
Cohesion: 0.11
Nodes (16): cmdk, @radix-ui/react-dialog, Command, CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem (+8 more)

### Community 15 - "SEOHead.tsx"
Cohesion: 0.13
Nodes (18): Blog, BlogCardMinimal(), BlogCardMinimalProps, Blog, BlogCategoryPicker(), ORG_ID, SITE_URL, findGuide() (+10 more)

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
Cohesion: 0.16
Nodes (20): ServicesIndex(), ServicesIndexProps, Footer(), DesignStudio(), ServiceCard(), ServicesCta(), ServicesCtaProps, findService() (+12 more)

### Community 22 - "PropertyMap.tsx"
Cohesion: 0.22
Nodes (13): react-leaflet, isValidCoordinate(), MapPositionSyncProps, matchesExpectedRegion(), normalizeLocationKey(), parseCoordinate(), parseCoordinatesFromUrl(), ParsedCoordinates (+5 more)

### Community 23 - "drawer.tsx"
Cohesion: 0.22
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 24 - "PropertiesManagement.tsx"
Cohesion: 0.09
Nodes (30): DeletableSelect(), DeleteConfirmDialog(), RichTextEditor(), COUNTRIES, getCityForDistrict(), TURKIYE_CITIES, AffectedProperty, CATEGORY_CONFIGS (+22 more)

### Community 25 - "Form Components"
Cohesion: 0.10
Nodes (20): @radix-ui/react-label, @radix-ui/react-slot, react-hook-form, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList (+12 more)

### Community 26 - "react"
Cohesion: 0.28
Nodes (10): react, DeletableSelectProps, FilterOption, PropertyFilters(), Checkbox, Input, SelectContent, SelectItem (+2 more)

### Community 27 - "Project Setup Docs"
Cohesion: 0.17
Nodes (8): Code Quality Guidelines, Google Analytics GA4 (G-ERQ8NMYJ6P), Google Tag Manager (GTM-T2QKMTMP), HTML Entry Point, Voi Home Logo — Apple Touch Icon, Voi Home Favicon 16x16, Supabase Cloud Backend, Voi Home Setup Checklist

### Community 28 - "Charts Data Visualization"
Cohesion: 0.23
Nodes (10): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartTooltipContent, getPayloadConfigFromPayload() (+2 more)

### Community 29 - "cn"
Cohesion: 0.08
Nodes (35): @radix-ui/react-context-menu, AlertDialogOverlay, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioItem, ContextMenuSeparator (+27 more)

### Community 30 - "Partners.tsx"
Cohesion: 0.11
Nodes (18): dompurify, OptimizedImage, OptimizedImageProps, constructionStatusTranslations, locationTranslations, PropertyCardProps, propertyTypeTranslations, statusTranslations (+10 more)

### Community 31 - "types.ts"
Cohesion: 0.18
Nodes (10): CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, Json, Tables (+2 more)

### Community 32 - "Contact Reply Email Function"
Cohesion: 0.24
Nodes (10): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RequestBody, RESEND_API_KEY, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (+2 more)

### Community 33 - "TypeScript Root Config"
Cohesion: 0.18
Nodes (10): compilerOptions, allowJs, noImplicitAny, noUnusedLocals, noUnusedParameters, paths, skipLibCheck, strictNullChecks (+2 more)

### Community 34 - "DesignStudio.tsx"
Cohesion: 0.08
Nodes (3): COPY, GROUPS, INTERIORS

### Community 35 - "RichTextEditor.tsx"
Cohesion: 0.29
Nodes (6): @tiptap/extension-color, @tiptap/extension-text-style, @tiptap/react, @tiptap/starter-kit, colors, RichTextEditorProps

### Community 36 - "MagazineManagement.tsx"
Cohesion: 0.19
Nodes (19): AffectedProperty, DeleteConfirmDialogProps, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader() (+11 more)

### Community 37 - "constants/property.ts"
Cohesion: 0.11
Nodes (17): ALANYA_DISTRICTS, ANKARA_DISTRICTS, ANTALYA_DISTRICTS, BENEFIT_OPTIONS, BODRUM_DISTRICTS, BURSA_DISTRICTS, CONSTRUCTION_STATUSES, DEFAULT_FEATURES (+9 more)

### Community 38 - "Header.tsx"
Cohesion: 0.25
Nodes (8): PassportMock(), AdvisorWideCard(), CitizenshipCard(), CitizenshipPhotoCard(), COPY, EnquiryFormCard(), Lang, useCopy()

### Community 39 - "navigation-menu.tsx"
Cohesion: 0.25
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

### Community 41 - "MapPicker.tsx"
Cohesion: 0.20
Nodes (12): leaflet, open-location-code, @radix-ui/react-tabs, DEFAULT_CENTER, isFullPlusCode(), isValidPlusCode(), MapPicker(), MapPickerProps (+4 more)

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
Cohesion: 0.17
Nodes (11): @maplibre/maplibre-gl-leaflet, LoadingSpinner(), LoadingSpinnerProps, compactPrice(), FitBoundsProps, groupIcon(), MAP_STYLES, MapStyle (+3 more)

### Community 46 - "Property"
Cohesion: 0.21
Nodes (9): AreaDetails(), AreaDetailsProps, InvestmentReturns(), InvestmentReturnsProps, PropertyOverview(), PropertyOverviewProps, SortableRowProps, MarkerLayerProps (+1 more)

### Community 47 - "react-router-dom"
Cohesion: 0.31
Nodes (9): react-router-dom, CitizenshipBanner(), PhotoScroller(), PropertyScrollShowcase(), FeaturedProperties(), TURKEY_FILTER, ShatterHero(), useProperties() (+1 more)

### Community 48 - "pagination.tsx"
Cohesion: 0.15
Nodes (13): react-day-picker, ButtonProps, buttonVariants, Calendar(), CalendarProps, Pagination(), PaginationContent, PaginationEllipsis() (+5 more)

### Community 49 - "Button"
Cohesion: 0.26
Nodes (12): Header(), LanguageSwitcherProps, Button, DropdownMenuContent, DropdownMenuItem, SheetContent, SheetHeader(), SheetTitle (+4 more)

### Community 51 - "react-i18next"
Cohesion: 0.08
Nodes (26): react-i18next, AboutHero(), AboutHeroProps, FeatureRowProps, FounderProfileProps, ManifestoItem, ManifestoList(), ManifestoListProps (+18 more)

### Community 52 - "MagazineArchive.tsx"
Cohesion: 0.14
Nodes (17): FALLBACK_ISSUE, issueLabel(), MagazineIssue, MagazineIssueInput, magazineTable(), useMagazineIssues(), Article, COPY (+9 more)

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

### Community 59 - "utils.ts"
Cohesion: 0.08
Nodes (17): clsx, input-otp, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-tooltip, react-resizable-panels, tailwind-merge, HoverCardContent (+9 more)

### Community 60 - "indexnow.mjs"
Cohesion: 0.22
Nodes (9): changed, current, expectedSitemap, fileFor(), key, previous, removed, signature() (+1 more)

### Community 61 - "dropdown-menu.tsx"
Cohesion: 0.22
Nodes (8): @radix-ui/react-dropdown-menu, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent, DropdownMenuSubTrigger

### Community 63 - "SEOHead.tsx"
Cohesion: 0.12
Nodes (13): react-helmet-async, Voi Logo (White/Light Variant, PNG), Voi Logo (White Variant, PNG), TikTokIcon(), TikTokIconProps, MapSection(), absolute(), Crumb (+5 more)

### Community 64 - "Faq.tsx"
Cohesion: 0.21
Nodes (9): lucide-react, faqLang(), FaqList(), FaqTeaser(), TEASER_ITEMS, NotFoundState(), NotFoundStateProps, FAQ_SECTIONS (+1 more)

### Community 69 - "FaqList.tsx"
Cohesion: 0.33
Nodes (7): @radix-ui/react-accordion, FaqListProps, LINK_LABEL, AccordionContent, AccordionItem, AccordionTrigger, FaqItem

### Community 70 - "useProperties.ts"
Cohesion: 0.42
Nodes (7): getDistrictsForCity(), getCityAliases(), normalizeLocationText(), propertyMatchesCity(), FloorPlan, NearbyPlace, PaymentPlan

### Community 71 - "avatar.tsx"
Cohesion: 0.40
Nodes (4): @radix-ui/react-avatar, Avatar, AvatarFallback, AvatarImage

### Community 83 - "generate-sitemap.ts"
Cohesion: 0.22
Nodes (4): @supabase/supabase-js, SitemapEntry, staticEntries, today

### Community 84 - "dialog.tsx"
Cohesion: 0.60
Nodes (4): PropertyQuickView(), DialogContent, DialogDescription, DialogTitle

### Community 87 - "scroll-area.tsx"
Cohesion: 0.50
Nodes (3): @radix-ui/react-scroll-area, ScrollArea, ScrollBar

### Community 88 - "radio-group.tsx"
Cohesion: 0.50
Nodes (3): @radix-ui/react-radio-group, RadioGroup, RadioGroupItem

### Community 89 - "class-variance-authority"
Cohesion: 0.29
Nodes (8): class-variance-authority, @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 90 - "faq/index.ts"
Cohesion: 0.40
Nodes (4): FAQ_DISCLAIMER, FAQ_TEASER_NUMBERS, FaqLinkKind, FaqSection

## Knowledge Gaps
- **31 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 565 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `BlogsManagement.tsx`, `QuickFilterBar.tsx`, `App.tsx`, `StatsOverlay.tsx`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `client.ts`, `package.json`, `sidebar.tsx`, `LanguageTabs.tsx`, `command.tsx`, `SEOHead.tsx`, `PropertyDetail.tsx`, `Button`, `PropertyMap.tsx`, `drawer.tsx`, `PropertiesManagement.tsx`, `Form Components`, `Charts Data Visualization`, `cn`, `Partners.tsx`, `DesignStudio.tsx`, `RichTextEditor.tsx`, `MagazineManagement.tsx`, `Header.tsx`, `navigation-menu.tsx`, `MapPicker.tsx`, `PropertiesMap.tsx`, `Property`, `react-router-dom`, `pagination.tsx`, `Button`, `react-i18next`, `MagazineArchive.tsx`, `ErrorBoundary.tsx`, `utils.ts`, `dropdown-menu.tsx`, `SEOHead.tsx`, `Faq.tsx`, `StatementSection.tsx`, `ShatterHero.tsx`, `FaqList.tsx`, `useProperties.ts`, `avatar.tsx`, `dialog.tsx`, `scroll-area.tsx`, `radio-group.tsx`, `class-variance-authority`, `YouTubeFacade.tsx`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `BlogsManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14583333333333334 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Faq.tsx` to `BlogsManagement.tsx`, `QuickFilterBar.tsx`, `hooks/use-toast.ts`, `services/index.ts`, `TurkishCitizenship.tsx`, `client.ts`, `package.json`, `sidebar.tsx`, `LanguageTabs.tsx`, `command.tsx`, `SEOHead.tsx`, `PropertyDetail.tsx`, `Button`, `PropertyMap.tsx`, `PropertiesManagement.tsx`, `Form Components`, `react`, `cn`, `Partners.tsx`, `DesignStudio.tsx`, `RichTextEditor.tsx`, `MagazineManagement.tsx`, `Header.tsx`, `navigation-menu.tsx`, `MapPicker.tsx`, `RestoreHiddenOptions.tsx`, `PropertiesMap.tsx`, `Property`, `react-router-dom`, `pagination.tsx`, `Button`, `react-i18next`, `MagazineArchive.tsx`, `ErrorBoundary.tsx`, `utils.ts`, `dropdown-menu.tsx`, `SEOHead.tsx`, `ShatterHero.tsx`, `FaqList.tsx`, `dialog.tsx`, `radio-group.tsx`, `YouTubeFacade.tsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `BlogsManagement.tsx`, `QuickFilterBar.tsx`, `hooks/use-toast.ts`, `sidebar.tsx`, `LanguageTabs.tsx`, `command.tsx`, `PropertyDetail.tsx`, `drawer.tsx`, `PropertiesManagement.tsx`, `Form Components`, `react`, `Charts Data Visualization`, `Partners.tsx`, `MagazineManagement.tsx`, `navigation-menu.tsx`, `MapPicker.tsx`, `pagination.tsx`, `Button`, `react-i18next`, `utils.ts`, `dropdown-menu.tsx`, `FaqList.tsx`, `avatar.tsx`, `dialog.tsx`, `scroll-area.tsx`, `radio-group.tsx`, `class-variance-authority`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `QuickFilterBar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11 - nodes in this community are weakly interconnected._