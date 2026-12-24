# Graph Report - voi home website  (2026-12-24)

## Corpus Check
- 249 files · ~158,256 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1357 nodes · 3407 edges · 93 communities (73 shown, 20 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4a4ccb31`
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
- client.ts
- package.json
- sidebar.tsx
- react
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
- hover-card.tsx
- RestoreHiddenOptions.tsx
- Contact Email Function
- Voi Home — Voice
- PropertiesMap.tsx
- Property
- useCustomOptions.ts
- pagination.tsx
- Magazine.tsx
- CLAUDE.md
- react-i18next
- MagazineArchive.tsx
- Pill Picker Component
- Vite Build Config
- OurServices.tsx
- prerender.mjs
- eslint.config.js
- ErrorBoundary.tsx
- input-otp.tsx
- indexnow.mjs
- dropdown-menu.tsx
- Hero Villa - Luxury Modern Villa with Infinity Pool at Sunset
- Partners.tsx
- Faq.tsx
- OG Preview Function
- react
- Auth.tsx
- Sitemap Edge Function
- DashboardOverview.tsx
- useProperties.ts
- context-menu.tsx
- Favicon Assets
- Crawler Configuration
- OG Social Share Image (Mr. Property Brand — Outdated)
- Aspect Ratio Component
- Collapsible Component
- Tailwind Configuration
- Placeholder Image
- Project README
- generate-sitemap.ts
- ResponsiveTable.tsx
- 20261214120000_magazine_issues.sql
- scroll-area.tsx
- radio-group.tsx
- class-variance-authority
- resizable.tsx
- useIsMobile
- progress.tsx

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
- `PropertyCardMinimalProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCardMinimal.tsx → src/types/property.ts
- `Props` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyQuickView.tsx → src/types/property.ts
- `PropertyCardProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCard.tsx → src/types/property.ts

## Import Cycles
- 2-file cycle: `src/components/dashboard/DashboardSidebar.tsx -> src/pages/dashboard/Dashboard.tsx -> src/components/dashboard/DashboardSidebar.tsx`

## Communities (93 total, 20 thin omitted)

### Community 0 - "BlogsManagement.tsx"
Cohesion: 0.11
Nodes (30): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, sonner, ImageUpload(), ImageUploadProps, MultiImageUpload(), MultiImageUploadProps (+22 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "QuickFilterBar.tsx"
Cohesion: 0.11
Nodes (17): @radix-ui/react-slider, CustomVideoPlayerProps, PropertyFiltersProps, fmt(), LAYOUTS, Option(), OTHER_AREAS, Pill() (+9 more)

### Community 3 - "App.tsx"
Cohesion: 0.08
Nodes (32): i18next, next-themes, react-dom, About, App(), Auth, BlogDetail, Blogs (+24 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.29
Nodes (7): Stat, StatBand(), StatBandProps, Stat, StatsOverlay(), StatsOverlayProps, skipCountUp()

### Community 5 - "Button"
Cohesion: 0.10
Nodes (14): react-router-dom, CitizenshipBanner(), PhotoScroller(), PhotoScrollerProps, ProcessSteps(), ProcessStepsProps, Step, PropertyScrollShowcase() (+6 more)

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.11
Nodes (27): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+19 more)

### Community 7 - "services/index.ts"
Cohesion: 0.12
Nodes (12): ServiceCardProps, SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, ServiceDef, ServiceLang (+4 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.08
Nodes (26): FaqListProps, LINK_LABEL, AccordionContent, AccordionItem, AccordionTrigger, FaqItem, AFTER, BENEFITS (+18 more)

### Community 9 - "client.ts"
Cohesion: 0.16
Nodes (11): @supabase/supabase-js, Blog, PartnerLogo, PartnerStrip(), Testimonial, TestimonialBreakProps, AuthContext, AuthContextType (+3 more)

### Community 10 - "package.json"
Cohesion: 0.05
Nodes (36): name, private, type, version, autoprefixer, clsx, date-fns, embla-carousel-auto-scroll (+28 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.13
Nodes (28): DashboardSidebar(), Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupContent (+20 more)

### Community 12 - "react"
Cohesion: 0.10
Nodes (19): class-variance-authority, react-day-picker, LanguageTabs(), LanguageTabsProps, MultiSelectCheckbox(), MultiSelectCheckboxProps, Badge(), BadgeProps (+11 more)

### Community 13 - "guides/index.ts"
Cohesion: 0.11
Nodes (13): howToBuy, offPlan, residencePermit, tapuGuide, dailyLife, europeanVsAsianSide, familyAreas, livingInIstanbul (+5 more)

### Community 14 - "command.tsx"
Cohesion: 0.11
Nodes (17): cmdk, @radix-ui/react-dialog, Command, CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem (+9 more)

### Community 15 - "SEOHead.tsx"
Cohesion: 0.10
Nodes (25): react-helmet-async, Voi Logo (White/Light Variant, PNG), Voi Logo (White Variant, PNG), BlogCategoryPicker(), TikTokIcon(), TikTokIconProps, absolute(), Crumb (+17 more)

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
Nodes (21): lucide-react, ServicesIndex(), ServicesIndexProps, LanguageSwitcher(), LanguageSwitcherProps, DesignStudio(), ServiceCard(), ServicesCta() (+13 more)

### Community 22 - "PropertyMap.tsx"
Cohesion: 0.10
Nodes (25): leaflet, open-location-code, @radix-ui/react-tabs, react-leaflet, DEFAULT_CENTER, isFullPlusCode(), isValidPlusCode(), MapPicker() (+17 more)

### Community 23 - "drawer.tsx"
Cohesion: 0.22
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 24 - "PropertiesManagement.tsx"
Cohesion: 0.14
Nodes (19): DeletableSelect(), DeleteConfirmDialog(), RichTextEditor(), getCityForDistrict(), AMENITY_ICON_OPTIONS, AMENITY_ICONS, CUSTOM_AMENITY_ICONS, DEFAULT_AMENITIES (+11 more)

### Community 25 - "Form Components"
Cohesion: 0.19
Nodes (12): @radix-ui/react-label, react-hook-form, FormControl, FormDescription, FormFieldContext, FormFieldContextValue, FormItem, FormItemContext (+4 more)

### Community 26 - "react"
Cohesion: 0.14
Nodes (16): DeletableSelectProps, FilterOption, PropertyFilters(), ShatterHero(), SLOT(), TILES, Checkbox, Input (+8 more)

### Community 27 - "Project Setup Docs"
Cohesion: 0.17
Nodes (8): Code Quality Guidelines, Google Analytics GA4 (G-ERQ8NMYJ6P), Google Tag Manager (GTM-T2QKMTMP), HTML Entry Point, Voi Home Logo — Apple Touch Icon, Voi Home Favicon 16x16, Supabase Cloud Backend, Voi Home Setup Checklist

### Community 28 - "Charts Data Visualization"
Cohesion: 0.23
Nodes (10): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartTooltipContent, getPayloadConfigFromPayload() (+2 more)

### Community 29 - "cn"
Cohesion: 0.08
Nodes (36): @radix-ui/react-avatar, @radix-ui/react-menubar, @radix-ui/react-slot, Avatar, AvatarFallback, AvatarImage, Breadcrumb, BreadcrumbEllipsis() (+28 more)

### Community 30 - "Partners.tsx"
Cohesion: 0.09
Nodes (23): dompurify, Blog, BlogCardMinimal(), BlogCardMinimalProps, TestimonialBreak(), OptimizedImage, OptimizedImageProps, constructionStatusTranslations (+15 more)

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
Cohesion: 0.17
Nodes (21): AffectedProperty, DeleteConfirmDialogProps, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader() (+13 more)

### Community 37 - "constants/property.ts"
Cohesion: 0.11
Nodes (16): ALANYA_DISTRICTS, ANKARA_DISTRICTS, ANTALYA_DISTRICTS, BENEFIT_OPTIONS, BODRUM_DISTRICTS, BURSA_DISTRICTS, CONSTRUCTION_STATUSES, DEFAULT_FEATURES (+8 more)

### Community 38 - "Header.tsx"
Cohesion: 0.17
Nodes (10): PASSPORT_CREDIT, PassportMock(), AdvisorWideCard(), CitizenshipCard(), CitizenshipPhotoCard(), COPY, EnquiryFormCard(), Lang (+2 more)

### Community 39 - "navigation-menu.tsx"
Cohesion: 0.25
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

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

### Community 47 - "useCustomOptions.ts"
Cohesion: 0.22
Nodes (9): AffectedProperty, CATEGORY_CONFIGS, CategoryConfig, DEFAULT_OPTIONS, DeleteConfirmation, mapStorageKeyToCategory(), OptionsState, STORAGE_KEYS (+1 more)

### Community 48 - "pagination.tsx"
Cohesion: 0.22
Nodes (8): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLinkProps, PaginationNext(), PaginationPrevious()

### Community 49 - "Magazine.tsx"
Cohesion: 0.18
Nodes (12): Header(), DropdownMenuContent, DropdownMenuItem, SheetHeader(), SheetTitle, Article, COPY, Folio() (+4 more)

### Community 51 - "react-i18next"
Cohesion: 0.10
Nodes (21): react-i18next, AboutHero(), AboutHeroProps, FounderProfileProps, ManifestoItem, ManifestoList(), ManifestoListProps, ServiceRow (+13 more)

### Community 52 - "MagazineArchive.tsx"
Cohesion: 0.25
Nodes (11): FALLBACK_ISSUE, issueLabel(), MagazineIssue, MagazineIssueInput, magazineTable(), useMagazineIssues(), Barcode(), COPY (+3 more)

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

### Community 59 - "input-otp.tsx"
Cohesion: 0.33
Nodes (5): input-otp, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

### Community 60 - "indexnow.mjs"
Cohesion: 0.22
Nodes (9): changed, current, expectedSitemap, fileFor(), key, previous, removed, signature() (+1 more)

### Community 61 - "dropdown-menu.tsx"
Cohesion: 0.22
Nodes (8): @radix-ui/react-dropdown-menu, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent, DropdownMenuSubTrigger

### Community 63 - "Partners.tsx"
Cohesion: 0.20
Nodes (13): PropertyCard(), Alert, AlertDescription, AlertTitle, alertVariants, Card, CardContent, CardDescription (+5 more)

### Community 64 - "Faq.tsx"
Cohesion: 0.24
Nodes (10): faqLang(), FaqList(), FaqTeaser(), TEASER_ITEMS, FAQ_DISCLAIMER, FAQ_SECTIONS, FAQ_TEASER_NUMBERS, FaqLinkKind (+2 more)

### Community 66 - "react"
Cohesion: 0.17
Nodes (4): react, FeatureRowProps, StatementSectionProps, YouTubeFacadeProps

### Community 67 - "Auth.tsx"
Cohesion: 0.32
Nodes (6): Voi Luxury Real Estate Logo (Auth Variant), MaintenanceCheck(), MaintenanceCheckProps, useAuth(), Auth(), DashboardOverview()

### Community 69 - "DashboardOverview.tsx"
Cohesion: 0.29
Nodes (7): DashboardSidebarProps, DashboardTab, DashboardOverviewProps, EMPTY_STATS, LOCALE_MAP, RecentActivity, Stats

### Community 70 - "useProperties.ts"
Cohesion: 0.28
Nodes (10): FeaturedProperties(), TURKEY_FILTER, getCityAliases(), normalizeLocationText(), propertyMatchesCity(), useProperties(), PropertiesMap(), FloorPlan (+2 more)

### Community 71 - "context-menu.tsx"
Cohesion: 0.18
Nodes (10): @radix-ui/react-context-menu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut() (+2 more)

### Community 83 - "generate-sitemap.ts"
Cohesion: 0.25
Nodes (3): SitemapEntry, staticEntries, today

### Community 84 - "ResponsiveTable.tsx"
Cohesion: 0.29
Nodes (6): MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps

### Community 87 - "scroll-area.tsx"
Cohesion: 0.50
Nodes (3): @radix-ui/react-scroll-area, ScrollArea, ScrollBar

### Community 88 - "radio-group.tsx"
Cohesion: 0.50
Nodes (3): @radix-ui/react-radio-group, RadioGroup, RadioGroupItem

### Community 89 - "class-variance-authority"
Cohesion: 0.31
Nodes (7): @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 90 - "resizable.tsx"
Cohesion: 0.50
Nodes (3): react-resizable-panels, ResizableHandle(), ResizablePanelGroup()

## Knowledge Gaps
- **31 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 563 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `BlogsManagement.tsx`, `QuickFilterBar.tsx`, `App.tsx`, `StatsOverlay.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `client.ts`, `package.json`, `sidebar.tsx`, `react`, `command.tsx`, `SEOHead.tsx`, `PropertyDetail.tsx`, `Button`, `PropertyMap.tsx`, `drawer.tsx`, `PropertiesManagement.tsx`, `Form Components`, `react`, `Charts Data Visualization`, `cn`, `Partners.tsx`, `DesignStudio.tsx`, `RichTextEditor.tsx`, `MagazineManagement.tsx`, `Header.tsx`, `navigation-menu.tsx`, `hover-card.tsx`, `PropertiesMap.tsx`, `Property`, `useCustomOptions.ts`, `pagination.tsx`, `Magazine.tsx`, `react-i18next`, `MagazineArchive.tsx`, `ErrorBoundary.tsx`, `input-otp.tsx`, `dropdown-menu.tsx`, `Partners.tsx`, `Faq.tsx`, `Auth.tsx`, `DashboardOverview.tsx`, `useProperties.ts`, `context-menu.tsx`, `ResponsiveTable.tsx`, `scroll-area.tsx`, `radio-group.tsx`, `class-variance-authority`, `useIsMobile`, `progress.tsx`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `BlogsManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11212121212121212 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `BlogsManagement.tsx`, `QuickFilterBar.tsx`, `Button`, `hooks/use-toast.ts`, `services/index.ts`, `TurkishCitizenship.tsx`, `client.ts`, `package.json`, `sidebar.tsx`, `react`, `command.tsx`, `SEOHead.tsx`, `PropertyDetail.tsx`, `PropertyMap.tsx`, `PropertiesManagement.tsx`, `react`, `cn`, `Partners.tsx`, `DesignStudio.tsx`, `RichTextEditor.tsx`, `MagazineManagement.tsx`, `Header.tsx`, `navigation-menu.tsx`, `RestoreHiddenOptions.tsx`, `PropertiesMap.tsx`, `Property`, `pagination.tsx`, `Magazine.tsx`, `react-i18next`, `MagazineArchive.tsx`, `ErrorBoundary.tsx`, `input-otp.tsx`, `dropdown-menu.tsx`, `Partners.tsx`, `Faq.tsx`, `react`, `Auth.tsx`, `DashboardOverview.tsx`, `context-menu.tsx`, `radio-group.tsx`, `resizable.tsx`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `BlogsManagement.tsx`, `QuickFilterBar.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `sidebar.tsx`, `react`, `command.tsx`, `PropertyDetail.tsx`, `PropertyMap.tsx`, `drawer.tsx`, `PropertiesManagement.tsx`, `Form Components`, `react`, `Charts Data Visualization`, `Partners.tsx`, `MagazineManagement.tsx`, `navigation-menu.tsx`, `hover-card.tsx`, `pagination.tsx`, `Magazine.tsx`, `react-i18next`, `input-otp.tsx`, `dropdown-menu.tsx`, `Partners.tsx`, `context-menu.tsx`, `scroll-area.tsx`, `radio-group.tsx`, `class-variance-authority`, `resizable.tsx`, `progress.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `QuickFilterBar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11462450592885376 - nodes in this community are weakly interconnected._