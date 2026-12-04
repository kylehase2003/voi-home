# Graph Report - voi home website  (2026-12-01)

## Corpus Check
- 242 files · ~141,935 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1260 nodes · 3047 edges · 86 communities (68 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ed2313ce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- BlogsManagement.tsx
- dependencies
- constants/property.ts
- App.tsx
- StatsOverlay.tsx
- Experience.tsx
- hooks/use-toast.ts
- PropertiesManagement.tsx
- TurkishCitizenship.tsx
- Dashboard.tsx
- package.json
- sidebar.tsx
- drawer.tsx
- guides/index.ts
- municipalities.ts
- BlogDetail.tsx
- TypeScript App Config
- Dev Tool Dependencies
- Shadcn UI Config
- TypeScript Node Config
- carousel.tsx
- Button
- MapPicker.tsx
- PropertiesMap.tsx
- PropertyMap.tsx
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
- useCustomOptions.ts
- RestoreHiddenOptions.tsx
- Build Scripts
- cn
- services/index.ts
- Contact Email Function
- Voi Home — Voice
- react-i18next
- input-otp.tsx
- client.ts
- RevealOnScroll.tsx
- Properties.tsx
- CLAUDE.md
- FaqList.tsx
- react
- Pill Picker Component
- Vite Build Config
- ContactSubmissions.tsx
- prerender.mjs
- eslint.config.js
- ErrorBoundary.tsx
- DashboardOverview.tsx
- indexnow.mjs
- PropertyCard.tsx
- Hero Villa - Luxury Modern Villa with Infinity Pool at Sunset
- Lead Webhook Integration
- OG Preview Function
- routes.ts
- generate-sitemap.ts
- Sitemap Edge Function
- MultiSelectCheckbox.tsx
- dropdown-menu.tsx
- Favicon Assets
- Crawler Configuration
- OG Social Share Image (Mr. Property Brand — Outdated)
- Aspect Ratio Component
- Collapsible Component
- Tailwind Configuration
- Placeholder Image
- Project README
- breadcrumb.tsx
- AuthContext.tsx
- config.ts
- utils.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 237 edges
2. `react` - 101 edges
3. `lucide-react` - 80 edges
4. `react-i18next` - 72 edges
5. `Button` - 44 edges
6. `react-router-dom` - 42 edges
7. `RevealOnScroll()` - 30 edges
8. `App()` - 27 edges
9. `Header()` - 26 edges
10. `supabase` - 24 edges

## Surprising Connections (you probably didn't know these)
- `HTML Entry Point` --references--> `Voi Home Logo — Apple Touch Icon`  [EXTRACTED]
  index.html → public/apple-touch-icon.png
- `HTML Entry Point` --references--> `Voi Home Favicon 16x16`  [EXTRACTED]
  index.html → public/favicon-16x16.png
- `Experience()` --calls--> `PhotoScroller()`  [EXTRACTED]
  src/pages/Experience.tsx → src/components/editorial/PhotoScroller.tsx
- `PropertyCardProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCard.tsx → src/types/property.ts
- `PropertyCardMinimalProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCardMinimal.tsx → src/types/property.ts

## Import Cycles
- None detected.

## Communities (86 total, 18 thin omitted)

### Community 0 - "BlogsManagement.tsx"
Cohesion: 0.15
Nodes (27): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, sonner, LanguageTabs(), DialogContent, DialogHeader(), DialogTitle (+19 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "constants/property.ts"
Cohesion: 0.06
Nodes (35): @radix-ui/react-popover, @radix-ui/react-slider, CustomVideoPlayerProps, PropertyFiltersProps, CITIES, fmt(), LAYOUTS, Option() (+27 more)

### Community 3 - "App.tsx"
Cohesion: 0.11
Nodes (25): next-themes, About, App(), BlogDetail, Blogs, ComingSoon, Contact, Faq (+17 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.29
Nodes (7): Stat, StatBand(), StatBandProps, Stat, StatsOverlay(), StatsOverlayProps, skipCountUp()

### Community 5 - "Experience.tsx"
Cohesion: 0.16
Nodes (9): PartnerLogo, PartnerStrip(), ProcessSteps(), ProcessStepsProps, Step, Testimonial, TestimonialBreak(), TestimonialBreakProps (+1 more)

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.09
Nodes (31): @radix-ui/react-toast, Alert, AlertDescription, AlertTitle, alertVariants, Toast, ToastAction, ToastActionElement (+23 more)

### Community 7 - "PropertiesManagement.tsx"
Cohesion: 0.12
Nodes (23): MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps, RichTextEditor(), getCityForDistrict() (+15 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.12
Nodes (18): @radix-ui/react-accordion, CitizenshipBanner(), PASSPORT_CREDIT, PassportMock(), FaqListProps, LINK_LABEL, AccordionContent, AccordionItem (+10 more)

### Community 9 - "Dashboard.tsx"
Cohesion: 0.16
Nodes (14): zod, Auth, Dashboard, Voi Luxury Real Estate Logo (Auth Variant), LanguageSwitcher(), useAuth(), Auth(), BlogsManagement() (+6 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (31): name, private, type, version, autoprefixer, date-fns, embla-carousel-auto-scroll, eslint (+23 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.10
Nodes (30): DashboardSidebar(), Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction (+22 more)

### Community 12 - "drawer.tsx"
Cohesion: 0.22
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 13 - "guides/index.ts"
Cohesion: 0.11
Nodes (13): howToBuy, offPlan, residencePermit, tapuGuide, dailyLife, europeanVsAsianSide, familyAreas, livingInIstanbul (+5 more)

### Community 14 - "municipalities.ts"
Cohesion: 0.15
Nodes (4): PhotoScroller(), PhotoScrollerProps, MUNICIPALITIES, Municipality

### Community 15 - "BlogDetail.tsx"
Cohesion: 0.13
Nodes (18): lucide-react, Blog, BlogCategoryPicker(), NotFoundState(), NotFoundStateProps, ORG_ID, SITE_URL, findGuide() (+10 more)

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
Cohesion: 0.12
Nodes (22): dompurify, embla-carousel-react, CustomCursor(), FAQItem, PropertyFAQ(), Carousel, CarouselApi, CarouselContent (+14 more)

### Community 21 - "Button"
Cohesion: 0.19
Nodes (17): react-router-dom, ServicesIndex(), ServicesIndexProps, ServiceCard(), ServicesCta(), ServicesCtaProps, findService(), getServiceContent() (+9 more)

### Community 22 - "MapPicker.tsx"
Cohesion: 0.18
Nodes (14): leaflet, open-location-code, @radix-ui/react-tabs, LanguageTabsProps, DEFAULT_CENTER, isFullPlusCode(), isValidPlusCode(), MapPicker() (+6 more)

### Community 23 - "PropertiesMap.tsx"
Cohesion: 0.17
Nodes (11): @maplibre/maplibre-gl-leaflet, LoadingSpinner(), LoadingSpinnerProps, compactPrice(), FitBoundsProps, groupIcon(), MAP_STYLES, MapStyle (+3 more)

### Community 24 - "PropertyMap.tsx"
Cohesion: 0.22
Nodes (13): react-leaflet, isValidCoordinate(), MapPositionSyncProps, matchesExpectedRegion(), normalizeLocationKey(), parseCoordinate(), parseCoordinatesFromUrl(), ParsedCoordinates (+5 more)

### Community 25 - "Form Components"
Cohesion: 0.19
Nodes (12): @radix-ui/react-label, react-hook-form, FormControl, FormDescription, FormFieldContext, FormFieldContextValue, FormItem, FormItemContext (+4 more)

### Community 26 - "ShatterHero.tsx"
Cohesion: 0.10
Nodes (19): DeletableSelect(), DeletableSelectProps, FilterOption, PropertyFilters(), ShatterHero(), SLOT(), TILES, Input (+11 more)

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
Cohesion: 0.24
Nodes (11): PropertyScrollShowcase(), FeaturedProperties(), TURKEY_FILTER, Header(), PropertyCardMinimal(), Button, SheetContent, SheetHeader() (+3 more)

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
Cohesion: 0.17
Nodes (15): AreaDetails(), AreaDetailsProps, InvestmentReturns(), InvestmentReturnsProps, PropertyOverview(), PropertyOverviewProps, getCityAliases(), normalizeLocationText() (+7 more)

### Community 37 - "Navigation Menu Component"
Cohesion: 0.25
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 38 - "useCustomOptions.ts"
Cohesion: 0.22
Nodes (9): AffectedProperty, CATEGORY_CONFIGS, CategoryConfig, DEFAULT_OPTIONS, DeleteConfirmation, mapStorageKeyToCategory(), OptionsState, STORAGE_KEYS (+1 more)

### Community 39 - "RestoreHiddenOptions.tsx"
Cohesion: 0.38
Nodes (6): DEFAULT_CATEGORY_LABELS, formatStatusValue(), formatTransactionValue(), HiddenDefaults, RestoreHiddenOptions(), RestoreHiddenOptionsProps

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

### Community 41 - "cn"
Cohesion: 0.09
Nodes (33): @radix-ui/react-avatar, @radix-ui/react-context-menu, @radix-ui/react-menubar, AlertDialogOverlay, Avatar, AvatarFallback, AvatarImage, CardFooter (+25 more)

### Community 42 - "services/index.ts"
Cohesion: 0.22
Nodes (11): ServiceCardProps, SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, ServiceDef, serviceLang (+3 more)

### Community 43 - "Contact Email Function"
Cohesion: 0.43
Nodes (6): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RESEND_API_KEY, validateInput()

### Community 44 - "Voi Home — Voice"
Cohesion: 0.33
Nodes (5): Arabic and Russian, Audiences, Mechanics, Principles, Voi Home — Voice

### Community 45 - "react-i18next"
Cohesion: 0.12
Nodes (20): react-helmet-async, Voi Logo (White/Light Variant, PNG), Voi Logo (White Variant, PNG), Footer(), TikTokIcon(), TikTokIconProps, MapSection(), absolute() (+12 more)

### Community 46 - "input-otp.tsx"
Cohesion: 0.33
Nodes (5): input-otp, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

### Community 47 - "client.ts"
Cohesion: 0.21
Nodes (9): ImageUpload(), ImageUploadProps, MultiImageUpload(), MultiImageUploadProps, SortableImageProps, FilterOption, FilterOptions, supabase (+1 more)

### Community 48 - "RevealOnScroll.tsx"
Cohesion: 0.10
Nodes (20): react-i18next, AboutHero(), AboutHeroProps, FeatureRowProps, FounderProfileProps, ManifestoItem, ManifestoList(), ManifestoListProps (+12 more)

### Community 49 - "Properties.tsx"
Cohesion: 0.15
Nodes (13): react-day-picker, ButtonProps, buttonVariants, Calendar(), CalendarProps, Pagination(), PaginationContent, PaginationEllipsis() (+5 more)

### Community 51 - "FaqList.tsx"
Cohesion: 0.24
Nodes (10): faqLang(), FaqList(), FaqTeaser(), TEASER_ITEMS, FAQ_DISCLAIMER, FAQ_SECTIONS, FAQ_TEASER_NUMBERS, FaqLinkKind (+2 more)

### Community 52 - "react"
Cohesion: 0.22
Nodes (3): react, StatementSectionProps, YouTubeFacadeProps

### Community 53 - "Pill Picker Component"
Cohesion: 0.50
Nodes (4): pillClass(), PillOption, PillPicker(), PillPickerProps

### Community 54 - "Vite Build Config"
Cohesion: 0.50
Nodes (3): lovable-tagger, vite, @vitejs/plugin-react-swc

### Community 55 - "ContactSubmissions.tsx"
Cohesion: 0.21
Nodes (14): @radix-ui/react-checkbox, AffectedProperty, DeleteConfirmDialog(), DeleteConfirmDialogProps, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription (+6 more)

### Community 56 - "prerender.mjs"
Cohesion: 0.20
Nodes (13): CONCURRENCY, DIST, main(), worker(), MIME, outFile(), PIXEL, puppeteer (+5 more)

### Community 57 - "eslint.config.js"
Cohesion: 0.33
Nodes (5): @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, typescript-eslint

### Community 58 - "ErrorBoundary.tsx"
Cohesion: 0.22
Nodes (3): ErrorBoundary, Props, State

### Community 59 - "DashboardOverview.tsx"
Cohesion: 0.25
Nodes (8): DashboardSidebarProps, DashboardTab, DashboardOverview(), DashboardOverviewProps, EMPTY_STATS, LOCALE_MAP, RecentActivity, Stats

### Community 60 - "indexnow.mjs"
Cohesion: 0.22
Nodes (9): changed, current, expectedSitemap, fileFor(), key, previous, removed, signature() (+1 more)

### Community 61 - "PropertyCard.tsx"
Cohesion: 0.10
Nodes (18): Blog, BlogCardMinimal(), BlogCardMinimalProps, OptimizedImage, OptimizedImageProps, constructionStatusTranslations, locationTranslations, PropertyCard() (+10 more)

### Community 66 - "routes.ts"
Cohesion: 0.47
Nodes (3): OurServices(), getBlogUrl(), ROUTES

### Community 67 - "generate-sitemap.ts"
Cohesion: 0.22
Nodes (4): @supabase/supabase-js, SitemapEntry, staticEntries, today

### Community 70 - "MultiSelectCheckbox.tsx"
Cohesion: 0.38
Nodes (5): MultiSelectCheckbox(), MultiSelectCheckboxProps, Badge(), BadgeProps, badgeVariants

### Community 71 - "dropdown-menu.tsx"
Cohesion: 0.18
Nodes (11): @radix-ui/react-dropdown-menu, LanguageSwitcherProps, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator (+3 more)

### Community 82 - "breadcrumb.tsx"
Cohesion: 0.22
Nodes (8): @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 84 - "AuthContext.tsx"
Cohesion: 0.29
Nodes (5): MaintenanceCheck(), MaintenanceCheckProps, AuthContext, AuthContextType, AuthProvider()

### Community 89 - "utils.ts"
Cohesion: 0.10
Nodes (15): clsx, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, react-resizable-panels, tailwind-merge, HoverCardContent (+7 more)

## Knowledge Gaps
- **32 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+27 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 522 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _32 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `BlogsManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14615384615384616 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `BlogsManagement.tsx`, `constants/property.ts`, `App.tsx`, `StatsOverlay.tsx`, `Experience.tsx`, `hooks/use-toast.ts`, `PropertiesManagement.tsx`, `TurkishCitizenship.tsx`, `Dashboard.tsx`, `package.json`, `sidebar.tsx`, `drawer.tsx`, `municipalities.ts`, `BlogDetail.tsx`, `carousel.tsx`, `Button`, `MapPicker.tsx`, `PropertiesMap.tsx`, `PropertyMap.tsx`, `Form Components`, `ShatterHero.tsx`, `Charts Data Visualization`, `command.tsx`, `Properties.tsx`, `class-variance-authority`, `RichTextEditor.tsx`, `Property`, `Navigation Menu Component`, `useCustomOptions.ts`, `cn`, `react-i18next`, `input-otp.tsx`, `client.ts`, `RevealOnScroll.tsx`, `Properties.tsx`, `FaqList.tsx`, `ContactSubmissions.tsx`, `ErrorBoundary.tsx`, `DashboardOverview.tsx`, `PropertyCard.tsx`, `MultiSelectCheckbox.tsx`, `dropdown-menu.tsx`, `breadcrumb.tsx`, `AuthContext.tsx`, `utils.ts`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `BlogsManagement.tsx`, `constants/property.ts`, `hooks/use-toast.ts`, `PropertiesManagement.tsx`, `TurkishCitizenship.tsx`, `Dashboard.tsx`, `sidebar.tsx`, `drawer.tsx`, `carousel.tsx`, `MapPicker.tsx`, `Form Components`, `ShatterHero.tsx`, `Charts Data Visualization`, `command.tsx`, `Properties.tsx`, `class-variance-authority`, `Navigation Menu Component`, `react-i18next`, `input-otp.tsx`, `RevealOnScroll.tsx`, `Properties.tsx`, `ContactSubmissions.tsx`, `PropertyCard.tsx`, `MultiSelectCheckbox.tsx`, `dropdown-menu.tsx`, `breadcrumb.tsx`, `utils.ts`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `constants/property.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.056025369978858354 - nodes in this community are weakly interconnected._