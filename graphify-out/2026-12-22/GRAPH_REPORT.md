# Graph Report - voi home website  (2026-12-22)

## Corpus Check
- 245 files · ~152,351 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1311 nodes · 3252 edges · 85 communities (64 shown, 21 thin omitted)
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
- QuickFilterBar.tsx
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
- Header.tsx
- types.ts
- Contact Reply Email Function
- TypeScript Root Config
- class-variance-authority
- RichTextEditor.tsx
- Property
- PropertyFilters.tsx
- generate-sitemap.ts
- navigation-menu.tsx
- Build Scripts
- sheet.tsx
- RestoreHiddenOptions.tsx
- Contact Email Function
- Voi Home — Voice
- react-i18next
- input-otp.tsx
- Partners.tsx
- react-i18next
- Properties.tsx
- CLAUDE.md
- TeamSection.tsx
- CustomVideoPlayer.tsx
- Pill Picker Component
- Vite Build Config
- OurServices.tsx
- prerender.mjs
- eslint.config.js
- ErrorBoundary.tsx
- dropdown-menu.tsx
- indexnow.mjs
- PropertyCard.tsx
- Hero Villa - Luxury Modern Villa with Infinity Pool at Sunset
- breadcrumb.tsx
- Links.tsx
- OG Preview Function
- ResponsiveTable.tsx
- avatar.tsx
- Sitemap Edge Function
- useIsMobile
- Favicon Assets
- Crawler Configuration
- OG Social Share Image (Mr. Property Brand — Outdated)
- Aspect Ratio Component
- Collapsible Component
- Tailwind Configuration
- Placeholder Image
- Project README
- config.ts
- 20261214120000_magazine_issues.sql
- react

## God Nodes (most connected - your core abstractions)
1. `cn()` - 237 edges
2. `react` - 105 edges
3. `lucide-react` - 82 edges
4. `react-i18next` - 73 edges
5. `Button` - 49 edges
6. `react-router-dom` - 43 edges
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
- `Services()` --calls--> `FaqTeaser()`  [EXTRACTED]
  src/pages/Services.tsx → src/components/faq/FaqTeaser.tsx
- `CommandShortcut()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/command.tsx → src/lib/utils.ts

## Import Cycles
- 2-file cycle: `src/components/dashboard/DashboardSidebar.tsx -> src/pages/dashboard/Dashboard.tsx -> src/components/dashboard/DashboardSidebar.tsx`

## Communities (85 total, 21 thin omitted)

### Community 0 - "PropertiesManagement.tsx"
Cohesion: 0.05
Nodes (90): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, sonner, DeletableSelect(), DeletableSelectProps, AffectedProperty, DeleteConfirmDialog() (+82 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "constants/property.ts"
Cohesion: 0.11
Nodes (16): ALANYA_DISTRICTS, ANKARA_DISTRICTS, ANTALYA_DISTRICTS, BENEFIT_OPTIONS, BODRUM_DISTRICTS, BURSA_DISTRICTS, CONSTRUCTION_STATUSES, DEFAULT_FEATURES (+8 more)

### Community 3 - "App.tsx"
Cohesion: 0.06
Nodes (47): next-themes, react-dom, zod, About, App(), Auth, BlogDetail, Blogs (+39 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.29
Nodes (7): Stat, StatBand(), StatBandProps, Stat, StatsOverlay(), StatsOverlayProps, skipCountUp()

### Community 5 - "Button"
Cohesion: 0.12
Nodes (18): BlogCategoryPicker(), PartnerLogo, PartnerStrip(), PhotoScroller(), PhotoScrollerProps, PropertyScrollShowcase(), StoryScroll(), StoryScrollProps (+10 more)

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.09
Nodes (32): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+24 more)

### Community 7 - "services/index.ts"
Cohesion: 0.12
Nodes (12): ServiceCardProps, SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, ServiceDef, ServiceLang (+4 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.06
Nodes (37): @radix-ui/react-accordion, PASSPORT_CREDIT, faqLang(), FaqList(), FaqListProps, LINK_LABEL, FaqTeaser(), TEASER_ITEMS (+29 more)

### Community 9 - "react-router-dom"
Cohesion: 0.14
Nodes (16): react-router-dom, Blog, NotFoundState(), NotFoundStateProps, ORG_ID, SITE_URL, findGuide(), GUIDES (+8 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (33): name, private, type, version, autoprefixer, clsx, date-fns, embla-carousel-auto-scroll (+25 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.11
Nodes (31): DashboardSidebar(), Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction (+23 more)

### Community 12 - "QuickFilterBar.tsx"
Cohesion: 0.15
Nodes (13): @radix-ui/react-popover, CITIES, fmt(), LAYOUTS, Option(), OTHER_AREAS, Pill(), POPULAR_AREAS (+5 more)

### Community 13 - "guides/index.ts"
Cohesion: 0.11
Nodes (13): howToBuy, offPlan, residencePermit, tapuGuide, dailyLife, europeanVsAsianSide, familyAreas, livingInIstanbul (+5 more)

### Community 14 - "command.tsx"
Cohesion: 0.17
Nodes (10): cmdk, Command, CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList (+2 more)

### Community 15 - "Magazine.tsx"
Cohesion: 0.08
Nodes (16): LanguageSwitcherProps, DropdownMenuContent, DropdownMenuItem, MUNICIPALITIES, FALLBACK_ISSUE, issueLabel(), MagazineIssue, MagazineIssueInput (+8 more)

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
Cohesion: 0.13
Nodes (20): dompurify, embla-carousel-react, FAQItem, PropertyFAQ(), Carousel, CarouselApi, CarouselContent, CarouselContext (+12 more)

### Community 21 - "Button"
Cohesion: 0.17
Nodes (20): lucide-react, CitizenshipBanner(), PassportMock(), ServicesIndex(), ServicesIndexProps, ServiceCard(), ServicesCta(), ServicesCtaProps (+12 more)

### Community 22 - "MapPicker.tsx"
Cohesion: 0.12
Nodes (22): leaflet, open-location-code, react-leaflet, DEFAULT_CENTER, isFullPlusCode(), isValidPlusCode(), MapPicker(), MapPickerProps (+14 more)

### Community 23 - "PropertiesMap.tsx"
Cohesion: 0.14
Nodes (13): @maplibre/maplibre-gl-leaflet, OptimizedImage, OptimizedImageProps, LoadingSpinner(), LoadingSpinnerProps, compactPrice(), FitBoundsProps, groupIcon() (+5 more)

### Community 24 - "useProperties.ts"
Cohesion: 0.36
Nodes (8): PropertyFilters(), getDistrictsForCity(), getCityAliases(), normalizeLocationText(), propertyMatchesCity(), FloorPlan, NearbyPlace, PaymentPlan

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
Nodes (44): @radix-ui/react-context-menu, @radix-ui/react-scroll-area, react-resizable-panels, vaul, AlertDialogOverlay, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem (+36 more)

### Community 30 - "Header.tsx"
Cohesion: 0.29
Nodes (6): SheetHeader(), SheetTitle, FilterOption, FilterOptions, useFilterOptions(), Properties()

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
Nodes (14): AreaDetails(), AreaDetailsProps, InvestmentReturns(), InvestmentReturnsProps, PropertyCardProps, constructionStatusTranslations, locationTranslations, PropertyCardMinimalProps (+6 more)

### Community 37 - "PropertyFilters.tsx"
Cohesion: 0.24
Nodes (8): @radix-ui/react-checkbox, FilterOption, PropertyFiltersProps, Props, Checkbox, COUNTRIES, TURKIYE_CITIES, PropertyFilters

### Community 38 - "generate-sitemap.ts"
Cohesion: 0.22
Nodes (4): @supabase/supabase-js, SitemapEntry, staticEntries, today

### Community 39 - "navigation-menu.tsx"
Cohesion: 0.25
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

### Community 41 - "sheet.tsx"
Cohesion: 0.29
Nodes (7): @radix-ui/react-dialog, SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetOverlay, sheetVariants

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
Cohesion: 0.18
Nodes (14): AboutHero(), TeamSection(), Footer(), Header(), MapSection(), RevealOnScroll(), absolute(), Crumb (+6 more)

### Community 46 - "input-otp.tsx"
Cohesion: 0.33
Nodes (5): input-otp, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

### Community 47 - "Partners.tsx"
Cohesion: 0.18
Nodes (16): constructionStatusTranslations, locationTranslations, PropertyCard(), propertyTypeTranslations, statusTranslations, Alert, AlertDescription, AlertTitle (+8 more)

### Community 48 - "react-i18next"
Cohesion: 0.11
Nodes (13): react-i18next, AboutHeroProps, FeatureRowProps, FounderProfileProps, ManifestoItem, ManifestoList(), ManifestoListProps, ProcessSteps() (+5 more)

### Community 49 - "Properties.tsx"
Cohesion: 0.15
Nodes (13): react-day-picker, ButtonProps, buttonVariants, Calendar(), CalendarProps, Pagination(), PaginationContent, PaginationEllipsis() (+5 more)

### Community 51 - "TeamSection.tsx"
Cohesion: 0.43
Nodes (4): TeamSectionProps, TEAM, TeamLang, TeamMember

### Community 52 - "CustomVideoPlayer.tsx"
Cohesion: 0.40
Nodes (3): @radix-ui/react-slider, CustomVideoPlayerProps, Slider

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

### Community 59 - "dropdown-menu.tsx"
Cohesion: 0.22
Nodes (8): @radix-ui/react-dropdown-menu, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent, DropdownMenuSubTrigger

### Community 60 - "indexnow.mjs"
Cohesion: 0.22
Nodes (9): changed, current, expectedSitemap, fileFor(), key, previous, removed, signature() (+1 more)

### Community 61 - "PropertyCard.tsx"
Cohesion: 0.19
Nodes (9): Blog, BlogCardMinimal(), BlogCardMinimalProps, Testimonial, TestimonialBreak(), TestimonialBreakProps, getTranslatedContent(), Partners() (+1 more)

### Community 63 - "breadcrumb.tsx"
Cohesion: 0.22
Nodes (8): @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 64 - "Links.tsx"
Cohesion: 0.31
Nodes (7): react-helmet-async, Voi Logo (White/Light Variant, PNG), Voi Logo (White Variant, PNG), TikTokIcon(), TikTokIconProps, Links(), WhatsAppGlyph()

### Community 66 - "ResponsiveTable.tsx"
Cohesion: 0.29
Nodes (6): MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps

### Community 67 - "avatar.tsx"
Cohesion: 0.40
Nodes (4): @radix-ui/react-avatar, Avatar, AvatarFallback, AvatarImage

### Community 89 - "react"
Cohesion: 0.08
Nodes (16): @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-tooltip, react, LanguageTabsProps, StatementSectionProps, HoverCardContent (+8 more)

## Knowledge Gaps
- **31 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 547 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `PropertiesManagement.tsx`, `App.tsx`, `StatsOverlay.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `react-router-dom`, `package.json`, `sidebar.tsx`, `QuickFilterBar.tsx`, `command.tsx`, `Magazine.tsx`, `carousel.tsx`, `Button`, `MapPicker.tsx`, `PropertiesMap.tsx`, `useProperties.ts`, `Form Components`, `ShatterHero.tsx`, `Charts Data Visualization`, `cn`, `Header.tsx`, `class-variance-authority`, `RichTextEditor.tsx`, `Property`, `PropertyFilters.tsx`, `navigation-menu.tsx`, `sheet.tsx`, `react-i18next`, `input-otp.tsx`, `Partners.tsx`, `react-i18next`, `Properties.tsx`, `CustomVideoPlayer.tsx`, `dropdown-menu.tsx`, `PropertyCard.tsx`, `breadcrumb.tsx`, `ResponsiveTable.tsx`, `avatar.tsx`, `useIsMobile`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PropertiesManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.054419092578022556 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `PropertiesManagement.tsx`, `App.tsx`, `Button`, `hooks/use-toast.ts`, `services/index.ts`, `TurkishCitizenship.tsx`, `react-router-dom`, `package.json`, `sidebar.tsx`, `QuickFilterBar.tsx`, `command.tsx`, `Magazine.tsx`, `carousel.tsx`, `MapPicker.tsx`, `PropertiesMap.tsx`, `ShatterHero.tsx`, `cn`, `Header.tsx`, `RichTextEditor.tsx`, `Property`, `PropertyFilters.tsx`, `navigation-menu.tsx`, `sheet.tsx`, `RestoreHiddenOptions.tsx`, `react-i18next`, `input-otp.tsx`, `Partners.tsx`, `Properties.tsx`, `CustomVideoPlayer.tsx`, `OurServices.tsx`, `dropdown-menu.tsx`, `PropertyCard.tsx`, `breadcrumb.tsx`, `Links.tsx`, `react`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `PropertiesManagement.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `sidebar.tsx`, `QuickFilterBar.tsx`, `command.tsx`, `Magazine.tsx`, `carousel.tsx`, `PropertiesMap.tsx`, `Form Components`, `Charts Data Visualization`, `Header.tsx`, `class-variance-authority`, `PropertyFilters.tsx`, `navigation-menu.tsx`, `sheet.tsx`, `react-i18next`, `input-otp.tsx`, `Partners.tsx`, `react-i18next`, `Properties.tsx`, `CustomVideoPlayer.tsx`, `dropdown-menu.tsx`, `breadcrumb.tsx`, `avatar.tsx`, `react`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `constants/property.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._