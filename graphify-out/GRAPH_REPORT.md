# Graph Report - voi home website  (2026-12-24)

## Corpus Check
- 248 files · ~156,776 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1332 nodes · 3376 edges · 85 communities (64 shown, 21 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9d13009f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- BlogsManagement.tsx
- dependencies
- QuickFilterBar.tsx
- App.tsx
- StatsOverlay.tsx
- Button
- hooks/use-toast.ts
- services/index.ts
- TurkishCitizenship.tsx
- lucide-react
- package.json
- sidebar.tsx
- StatementSection.tsx
- guides/index.ts
- command.tsx
- Header.tsx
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
- context-menu.tsx
- RichTextEditor.tsx
- MagazineManagement.tsx
- constants/property.ts
- Properties.tsx
- navigation-menu.tsx
- Build Scripts
- utils.ts
- RestoreHiddenOptions.tsx
- Contact Email Function
- Voi Home — Voice
- PropertiesMap.tsx
- Property
- useCustomOptions.ts
- pagination.tsx
- generate-sitemap.ts
- CLAUDE.md
- react-i18next
- municipalities.ts
- Pill Picker Component
- Vite Build Config
- OurServices.tsx
- prerender.mjs
- eslint.config.js
- ErrorBoundary.tsx
- input-otp.tsx
- indexnow.mjs
- PropertyFAQ.tsx
- Hero Villa - Luxury Modern Villa with Infinity Pool at Sunset
- Partners.tsx
- useProperties.ts
- OG Preview Function
- YouTubeFacade.tsx
- Sitemap Edge Function
- MagazineArchive.tsx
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
- radio-group.tsx
- class-variance-authority

## God Nodes (most connected - your core abstractions)
1. `cn()` - 237 edges
2. `react` - 108 edges
3. `lucide-react` - 85 edges
4. `react-i18next` - 76 edges
5. `Button` - 51 edges
6. `react-router-dom` - 46 edges
7. `RevealOnScroll()` - 32 edges
8. `Header()` - 31 edges
9. `App()` - 29 edges
10. `supabase` - 28 edges

## Surprising Connections (you probably didn't know these)
- `HTML Entry Point` --references--> `Voi Home Logo — Apple Touch Icon`  [EXTRACTED]
  index.html → public/apple-touch-icon.png
- `HTML Entry Point` --references--> `Voi Home Favicon 16x16`  [EXTRACTED]
  index.html → public/favicon-16x16.png
- `CategoryConfig` --references--> `Property`  [EXTRACTED]
  src/hooks/useCustomOptions.ts → src/types/property.ts
- `MarkerLayerProps` --references--> `Property`  [EXTRACTED]
  src/pages/PropertiesMap.tsx → src/types/property.ts
- `PropertyCardProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCard.tsx → src/types/property.ts

## Import Cycles
- 2-file cycle: `src/components/dashboard/DashboardSidebar.tsx -> src/pages/dashboard/Dashboard.tsx -> src/components/dashboard/DashboardSidebar.tsx`

## Communities (85 total, 21 thin omitted)

### Community 0 - "BlogsManagement.tsx"
Cohesion: 0.12
Nodes (31): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, sonner, ImageUpload(), ImageUploadProps, LanguageTabs(), MultiImageUpload() (+23 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "QuickFilterBar.tsx"
Cohesion: 0.10
Nodes (20): @radix-ui/react-popover, @radix-ui/react-slider, CustomVideoPlayerProps, MultiSelectCheckbox(), MultiSelectCheckboxProps, PropertyFiltersProps, fmt(), LAYOUTS (+12 more)

### Community 3 - "App.tsx"
Cohesion: 0.06
Nodes (39): i18next, next-themes, react-dom, react-helmet-async, About, App(), Auth, BlogDetail (+31 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.38
Nodes (5): Stat, StatBand(), StatBandProps, StatsOverlay(), skipCountUp()

### Community 5 - "Button"
Cohesion: 0.30
Nodes (10): PartnerLogo, PartnerStrip(), PhotoScroller(), PropertyScrollShowcase(), FeaturedProperties(), TURKEY_FILTER, PropertyCardMinimal(), Button (+2 more)

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.11
Nodes (27): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+19 more)

### Community 7 - "services/index.ts"
Cohesion: 0.12
Nodes (12): ServiceCardProps, SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, ServiceDef, ServiceLang (+4 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.05
Nodes (39): @radix-ui/react-accordion, PASSPORT_CREDIT, PassportMock(), faqLang(), FaqList(), FaqListProps, LINK_LABEL, FaqTeaser() (+31 more)

### Community 9 - "lucide-react"
Cohesion: 0.14
Nodes (17): Blog, BlogCategoryPicker(), absolute(), Crumb, ORG_ID, SEOHeadProps, SITE_URL, findGuide() (+9 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (31): name, private, type, version, autoprefixer, date-fns, embla-carousel-auto-scroll, eslint (+23 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.07
Nodes (50): zod, Voi Luxury Real Estate Logo (Auth Variant), DashboardSidebar(), DashboardSidebarProps, MaintenanceCheck(), MaintenanceCheckProps, Separator, Sidebar (+42 more)

### Community 13 - "guides/index.ts"
Cohesion: 0.11
Nodes (13): howToBuy, offPlan, residencePermit, tapuGuide, dailyLife, europeanVsAsianSide, familyAreas, livingInIstanbul (+5 more)

### Community 14 - "command.tsx"
Cohesion: 0.11
Nodes (16): cmdk, @radix-ui/react-dialog, Command, CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem (+8 more)

### Community 15 - "Header.tsx"
Cohesion: 0.23
Nodes (15): Footer(), Header(), MapSection(), SEOHead(), ServicesCta(), DropdownMenuContent, DropdownMenuItem, SheetContent (+7 more)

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
Cohesion: 0.20
Nodes (19): embla-carousel-react, NotFoundState(), Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem (+11 more)

### Community 21 - "Button"
Cohesion: 0.19
Nodes (15): lucide-react, react-router-dom, CitizenshipBanner(), ServicesIndex(), ServicesIndexProps, NotFoundStateProps, ServiceCard(), ServicesCtaProps (+7 more)

### Community 22 - "PropertyMap.tsx"
Cohesion: 0.10
Nodes (27): leaflet, open-location-code, @radix-ui/react-tabs, react-leaflet, LanguageTabsProps, DEFAULT_CENTER, isFullPlusCode(), isValidPlusCode() (+19 more)

### Community 23 - "drawer.tsx"
Cohesion: 0.22
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 24 - "PropertiesManagement.tsx"
Cohesion: 0.15
Nodes (18): DeletableSelect(), RichTextEditor(), getCityForDistrict(), AMENITY_ICON_OPTIONS, AMENITY_ICONS, CUSTOM_AMENITY_ICONS, DEFAULT_AMENITIES, formatStatus() (+10 more)

### Community 25 - "Form Components"
Cohesion: 0.10
Nodes (20): @radix-ui/react-label, @radix-ui/react-slot, react-hook-form, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList (+12 more)

### Community 26 - "react"
Cohesion: 0.12
Nodes (18): react, DeletableSelectProps, FilterOption, PropertyFilters(), ShatterHero(), SLOT(), TILES, Checkbox (+10 more)

### Community 27 - "Project Setup Docs"
Cohesion: 0.17
Nodes (8): Code Quality Guidelines, Google Analytics GA4 (G-ERQ8NMYJ6P), Google Tag Manager (GTM-T2QKMTMP), HTML Entry Point, Voi Home Logo — Apple Touch Icon, Voi Home Favicon 16x16, Supabase Cloud Backend, Voi Home Setup Checklist

### Community 28 - "Charts Data Visualization"
Cohesion: 0.23
Nodes (10): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartTooltipContent, getPayloadConfigFromPayload() (+2 more)

### Community 29 - "cn"
Cohesion: 0.09
Nodes (34): @radix-ui/react-avatar, @radix-ui/react-dropdown-menu, AlertDialogOverlay, Avatar, AvatarFallback, AvatarImage, DialogFooter(), DialogOverlay (+26 more)

### Community 30 - "Partners.tsx"
Cohesion: 0.11
Nodes (17): dompurify, Blog, BlogCardMinimal(), BlogCardMinimalProps, Testimonial, TestimonialBreak(), TestimonialBreakProps, OptimizedImage (+9 more)

### Community 31 - "types.ts"
Cohesion: 0.18
Nodes (10): CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, Json, Tables (+2 more)

### Community 32 - "Contact Reply Email Function"
Cohesion: 0.24
Nodes (10): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RequestBody, RESEND_API_KEY, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (+2 more)

### Community 33 - "TypeScript Root Config"
Cohesion: 0.18
Nodes (10): compilerOptions, allowJs, noImplicitAny, noUnusedLocals, noUnusedParameters, paths, skipLibCheck, strictNullChecks (+2 more)

### Community 34 - "context-menu.tsx"
Cohesion: 0.18
Nodes (10): @radix-ui/react-context-menu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut() (+2 more)

### Community 35 - "RichTextEditor.tsx"
Cohesion: 0.29
Nodes (6): @tiptap/extension-color, @tiptap/extension-text-style, @tiptap/react, @tiptap/starter-kit, colors, RichTextEditorProps

### Community 36 - "MagazineManagement.tsx"
Cohesion: 0.15
Nodes (28): AffectedProperty, DeleteConfirmDialog(), DeleteConfirmDialogProps, PropertyQuickView(), AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription (+20 more)

### Community 37 - "constants/property.ts"
Cohesion: 0.11
Nodes (17): ALANYA_DISTRICTS, ANKARA_DISTRICTS, ANTALYA_DISTRICTS, BENEFIT_OPTIONS, BODRUM_DISTRICTS, BURSA_DISTRICTS, CONSTRUCTION_STATUSES, DEFAULT_FEATURES (+9 more)

### Community 38 - "Properties.tsx"
Cohesion: 0.16
Nodes (14): LanguageSwitcher(), LanguageSwitcherProps, AdvisorWideCard(), CitizenshipCard(), CitizenshipPhotoCard(), COPY, EnquiryFormCard(), Lang (+6 more)

### Community 39 - "navigation-menu.tsx"
Cohesion: 0.25
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

### Community 41 - "utils.ts"
Cohesion: 0.09
Nodes (15): clsx, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-scroll-area, @radix-ui/react-tooltip, react-resizable-panels, tailwind-merge, HoverCardContent (+7 more)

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
Cohesion: 0.21
Nodes (9): AreaDetails(), AreaDetailsProps, InvestmentReturns(), InvestmentReturnsProps, PropertyCardMinimalProps, PropertyOverview(), PropertyOverviewProps, SortableRowProps (+1 more)

### Community 47 - "useCustomOptions.ts"
Cohesion: 0.22
Nodes (9): AffectedProperty, CATEGORY_CONFIGS, CategoryConfig, DEFAULT_OPTIONS, DeleteConfirmation, mapStorageKeyToCategory(), OptionsState, STORAGE_KEYS (+1 more)

### Community 48 - "pagination.tsx"
Cohesion: 0.15
Nodes (13): react-day-picker, ButtonProps, buttonVariants, Calendar(), CalendarProps, Pagination(), PaginationContent, PaginationEllipsis() (+5 more)

### Community 49 - "generate-sitemap.ts"
Cohesion: 0.22
Nodes (4): @supabase/supabase-js, SitemapEntry, staticEntries, today

### Community 51 - "react-i18next"
Cohesion: 0.09
Nodes (25): react-i18next, AboutHero(), AboutHeroProps, FeatureRowProps, FounderProfileProps, ManifestoItem, ManifestoList(), ManifestoListProps (+17 more)

### Community 52 - "municipalities.ts"
Cohesion: 0.09
Nodes (7): PhotoScrollerProps, MUNICIPALITIES, Municipality, Article, COPY, Folio(), Lang

### Community 53 - "Pill Picker Component"
Cohesion: 0.50
Nodes (4): pillClass(), PillOption, PillPicker(), PillPickerProps

### Community 54 - "Vite Build Config"
Cohesion: 0.50
Nodes (3): lovable-tagger, vite, @vitejs/plugin-react-swc

### Community 55 - "OurServices.tsx"
Cohesion: 0.47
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

### Community 59 - "input-otp.tsx"
Cohesion: 0.33
Nodes (5): input-otp, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

### Community 60 - "indexnow.mjs"
Cohesion: 0.22
Nodes (9): changed, current, expectedSitemap, fileFor(), key, previous, removed, signature() (+1 more)

### Community 63 - "Partners.tsx"
Cohesion: 0.09
Nodes (27): MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps, constructionStatusTranslations, locationTranslations (+19 more)

### Community 64 - "useProperties.ts"
Cohesion: 0.46
Nodes (6): getCityAliases(), normalizeLocationText(), propertyMatchesCity(), FloorPlan, NearbyPlace, PaymentPlan

### Community 69 - "MagazineArchive.tsx"
Cohesion: 0.43
Nodes (6): issueLabel(), Barcode(), COPY, Cover(), CoverProps, MagazineArchive()

### Community 88 - "radio-group.tsx"
Cohesion: 0.50
Nodes (3): @radix-ui/react-radio-group, RadioGroup, RadioGroupItem

### Community 89 - "class-variance-authority"
Cohesion: 0.29
Nodes (8): class-variance-authority, @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

## Knowledge Gaps
- **31 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 540 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `BlogsManagement.tsx`, `QuickFilterBar.tsx`, `App.tsx`, `StatsOverlay.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `lucide-react`, `package.json`, `sidebar.tsx`, `StatementSection.tsx`, `command.tsx`, `Header.tsx`, `PropertyDetail.tsx`, `Button`, `PropertyMap.tsx`, `drawer.tsx`, `PropertiesManagement.tsx`, `Form Components`, `Charts Data Visualization`, `cn`, `Partners.tsx`, `context-menu.tsx`, `RichTextEditor.tsx`, `MagazineManagement.tsx`, `Properties.tsx`, `navigation-menu.tsx`, `utils.ts`, `PropertiesMap.tsx`, `Property`, `useCustomOptions.ts`, `pagination.tsx`, `react-i18next`, `municipalities.ts`, `ErrorBoundary.tsx`, `input-otp.tsx`, `PropertyFAQ.tsx`, `Partners.tsx`, `useProperties.ts`, `YouTubeFacade.tsx`, `useIsMobile`, `radio-group.tsx`, `class-variance-authority`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `BlogsManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11879432624113476 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `BlogsManagement.tsx`, `QuickFilterBar.tsx`, `App.tsx`, `Button`, `hooks/use-toast.ts`, `services/index.ts`, `TurkishCitizenship.tsx`, `lucide-react`, `package.json`, `sidebar.tsx`, `command.tsx`, `Header.tsx`, `PropertyDetail.tsx`, `PropertyMap.tsx`, `PropertiesManagement.tsx`, `Form Components`, `react`, `cn`, `Partners.tsx`, `context-menu.tsx`, `RichTextEditor.tsx`, `MagazineManagement.tsx`, `Properties.tsx`, `navigation-menu.tsx`, `utils.ts`, `RestoreHiddenOptions.tsx`, `PropertiesMap.tsx`, `Property`, `pagination.tsx`, `municipalities.ts`, `OurServices.tsx`, `ErrorBoundary.tsx`, `input-otp.tsx`, `PropertyFAQ.tsx`, `Partners.tsx`, `YouTubeFacade.tsx`, `MagazineArchive.tsx`, `radio-group.tsx`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `BlogsManagement.tsx`, `QuickFilterBar.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `sidebar.tsx`, `command.tsx`, `Header.tsx`, `PropertyDetail.tsx`, `PropertyMap.tsx`, `drawer.tsx`, `PropertiesManagement.tsx`, `Form Components`, `react`, `Charts Data Visualization`, `Partners.tsx`, `context-menu.tsx`, `MagazineManagement.tsx`, `navigation-menu.tsx`, `utils.ts`, `pagination.tsx`, `react-i18next`, `input-otp.tsx`, `Partners.tsx`, `radio-group.tsx`, `class-variance-authority`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `QuickFilterBar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09788359788359788 - nodes in this community are weakly interconnected._