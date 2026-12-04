# Graph Report - voi home website  (2026-12-01)

## Corpus Check
- 241 files · ~141,206 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1259 nodes · 3041 edges · 93 communities (73 shown, 20 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d4ddbf79`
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
- QuickFilterBar.tsx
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
- lucide-react
- Pill Picker Component
- Vite Build Config
- ContactSubmissions.tsx
- prerender.mjs
- eslint.config.js
- ErrorBoundary.tsx
- avatar.tsx
- indexnow.mjs
- PropertyCard.tsx
- Hero Villa - Luxury Modern Villa with Infinity Pool at Sunset
- Lead Webhook Integration
- OG Preview Function
- routes.ts
- generate-sitemap.ts
- Sitemap Edge Function
- useIsMobile
- react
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
- Auth.tsx
- AuthContext.tsx
- CustomVideoPlayer.tsx
- config.ts
- sonner.tsx
- radio-group.tsx
- resizable.tsx
- progress.tsx
- StatementSection.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 237 edges
2. `react` - 100 edges
3. `lucide-react` - 79 edges
4. `react-i18next` - 71 edges
5. `Button` - 44 edges
6. `react-router-dom` - 41 edges
7. `RevealOnScroll()` - 29 edges
8. `App()` - 27 edges
9. `Header()` - 27 edges
10. `supabase` - 24 edges

## Surprising Connections (you probably didn't know these)
- `HTML Entry Point` --references--> `Voi Home Logo — Apple Touch Icon`  [EXTRACTED]
  index.html → public/apple-touch-icon.png
- `HTML Entry Point` --references--> `Voi Home Favicon 16x16`  [EXTRACTED]
  index.html → public/favicon-16x16.png
- `PropertyCardMinimalProps` --references--> `Property`  [EXTRACTED]
  src/components/property/PropertyCardMinimal.tsx → src/types/property.ts
- `CategoryConfig` --references--> `Property`  [EXTRACTED]
  src/hooks/useCustomOptions.ts → src/types/property.ts
- `DrawerFooter()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/drawer.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (93 total, 20 thin omitted)

### Community 0 - "BlogsManagement.tsx"
Cohesion: 0.16
Nodes (23): LanguageTabs(), DialogContent, DialogDescription, DialogHeader(), DialogTitle, Label, labelVariants, Switch (+15 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "constants/property.ts"
Cohesion: 0.11
Nodes (16): ALANYA_DISTRICTS, ANKARA_DISTRICTS, ANTALYA_DISTRICTS, BENEFIT_OPTIONS, BODRUM_DISTRICTS, BURSA_DISTRICTS, CONSTRUCTION_STATUSES, DEFAULT_FEATURES (+8 more)

### Community 3 - "App.tsx"
Cohesion: 0.13
Nodes (22): About, App(), BlogDetail, Blogs, ComingSoon, Contact, Faq, Links (+14 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.29
Nodes (7): Stat, StatBand(), StatBandProps, Stat, StatsOverlay(), StatsOverlayProps, skipCountUp()

### Community 5 - "Experience.tsx"
Cohesion: 0.09
Nodes (18): PartnerLogo, PartnerStrip(), ProcessSteps(), ProcessStepsProps, Step, PropertyScrollShowcase(), ServiceRow, ServicesRows() (+10 more)

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.06
Nodes (43): @radix-ui/react-toast, MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps, Alert (+35 more)

### Community 7 - "PropertiesManagement.tsx"
Cohesion: 0.10
Nodes (28): sonner, DeleteConfirmDialog(), RichTextEditor(), getCityForDistrict(), AffectedProperty, CATEGORY_CONFIGS, CategoryConfig, DEFAULT_OPTIONS (+20 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.14
Nodes (15): @radix-ui/react-accordion, CitizenshipBanner(), PASSPORT_CREDIT, PassportMock(), AccordionContent, AccordionItem, AccordionTrigger, BENEFITS (+7 more)

### Community 9 - "Dashboard.tsx"
Cohesion: 0.14
Nodes (18): Dashboard, DashboardSidebar(), DashboardSidebarProps, useAuth(), BlogsManagement(), Dashboard(), DashboardContent(), DashboardTab (+10 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (32): name, private, type, version, autoprefixer, clsx, date-fns, embla-carousel-auto-scroll (+24 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.10
Nodes (29): Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent (+21 more)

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
Nodes (18): dompurify, react-router-dom, Blog, BlogCategoryPicker(), NotFoundState(), NotFoundStateProps, ORG_ID, SITE_URL (+10 more)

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
Cohesion: 0.23
Nodes (14): ServiceCard(), ServiceCardProps, ServicesCta(), ServicesCtaProps, findService(), getServiceContent(), ServiceDef, SERVICES (+6 more)

### Community 22 - "MapPicker.tsx"
Cohesion: 0.10
Nodes (27): leaflet, open-location-code, @radix-ui/react-tabs, react-leaflet, LanguageTabsProps, DEFAULT_CENTER, isFullPlusCode(), isValidPlusCode() (+19 more)

### Community 23 - "PropertiesMap.tsx"
Cohesion: 0.17
Nodes (11): @maplibre/maplibre-gl-leaflet, LoadingSpinner(), LoadingSpinnerProps, compactPrice(), FitBoundsProps, groupIcon(), MAP_STYLES, MapStyle (+3 more)

### Community 24 - "useProperties.ts"
Cohesion: 0.31
Nodes (9): PropertyFiltersProps, Props, getCityAliases(), normalizeLocationText(), propertyMatchesCity(), FloorPlan, NearbyPlace, PaymentPlan (+1 more)

### Community 25 - "Form Components"
Cohesion: 0.19
Nodes (12): @radix-ui/react-label, react-hook-form, FormControl, FormDescription, FormFieldContext, FormFieldContextValue, FormItem, FormItemContext (+4 more)

### Community 26 - "ShatterHero.tsx"
Cohesion: 0.12
Nodes (15): gsap, DeletableSelect(), DeletableSelectProps, FilterOption, PropertyFilters(), ShatterHero(), SLOT(), TILES (+7 more)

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
Cohesion: 0.23
Nodes (11): Header(), LanguageSwitcherProps, Button, DropdownMenuContent, DropdownMenuItem, SheetContent, SheetHeader(), SheetTitle (+3 more)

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
Cohesion: 0.18
Nodes (12): AreaDetails(), AreaDetailsProps, InvestmentReturns(), InvestmentReturnsProps, PropertyCardProps, FAQItem, PropertyFAQ(), PropertyOverview() (+4 more)

### Community 37 - "Navigation Menu Component"
Cohesion: 0.25
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 38 - "QuickFilterBar.tsx"
Cohesion: 0.15
Nodes (13): @radix-ui/react-popover, CITIES, fmt(), LAYOUTS, Option(), OTHER_AREAS, Pill(), POPULAR_AREAS (+5 more)

### Community 39 - "RestoreHiddenOptions.tsx"
Cohesion: 0.38
Nodes (6): DEFAULT_CATEGORY_LABELS, formatStatusValue(), formatTransactionValue(), HiddenDefaults, RestoreHiddenOptions(), RestoreHiddenOptionsProps

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

### Community 41 - "cn"
Cohesion: 0.09
Nodes (34): @radix-ui/react-context-menu, @radix-ui/react-hover-card, @radix-ui/react-menubar, AlertDialogOverlay, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel (+26 more)

### Community 42 - "services/index.ts"
Cohesion: 0.27
Nodes (9): SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, serviceLang, ServiceSection, ServiceSlug (+1 more)

### Community 43 - "Contact Email Function"
Cohesion: 0.43
Nodes (6): allowedOrigins, escapeHtml(), getCorsHeaders(), handler(), RESEND_API_KEY, validateInput()

### Community 44 - "Voi Home — Voice"
Cohesion: 0.33
Nodes (5): Arabic and Russian, Audiences, Mechanics, Principles, Voi Home — Voice

### Community 45 - "react-i18next"
Cohesion: 0.12
Nodes (15): react-helmet-async, Voi Logo (White/Light Variant, PNG), Voi Logo (White Variant, PNG), Footer(), TikTokIcon(), TikTokIconProps, MapSection(), absolute() (+7 more)

### Community 46 - "input-otp.tsx"
Cohesion: 0.33
Nodes (5): input-otp, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

### Community 47 - "client.ts"
Cohesion: 0.16
Nodes (12): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, ImageUpload(), ImageUploadProps, MultiImageUpload(), MultiImageUploadProps, SortableImageProps (+4 more)

### Community 48 - "RevealOnScroll.tsx"
Cohesion: 0.12
Nodes (18): react-i18next, AboutHero(), AboutHeroProps, FeatureRowProps, FounderProfileProps, ManifestoItem, ManifestoList(), ManifestoListProps (+10 more)

### Community 49 - "Properties.tsx"
Cohesion: 0.22
Nodes (8): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLinkProps, PaginationNext(), PaginationPrevious()

### Community 51 - "FaqList.tsx"
Cohesion: 0.18
Nodes (13): faqLang(), FaqList(), FaqListProps, LINK_LABEL, FaqTeaser(), TEASER_ITEMS, FAQ_DISCLAIMER, FAQ_SECTIONS (+5 more)

### Community 52 - "lucide-react"
Cohesion: 0.25
Nodes (5): lucide-react, LanguageSwitcher(), YouTubeFacadeProps, ComingSoon(), SOCIALS

### Community 53 - "Pill Picker Component"
Cohesion: 0.50
Nodes (4): pillClass(), PillOption, PillPicker(), PillPickerProps

### Community 54 - "Vite Build Config"
Cohesion: 0.50
Nodes (3): lovable-tagger, vite, @vitejs/plugin-react-swc

### Community 55 - "ContactSubmissions.tsx"
Cohesion: 0.24
Nodes (13): AffectedProperty, DeleteConfirmDialogProps, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader() (+5 more)

### Community 56 - "prerender.mjs"
Cohesion: 0.20
Nodes (13): CONCURRENCY, DIST, main(), worker(), MIME, outFile(), PIXEL, puppeteer (+5 more)

### Community 57 - "eslint.config.js"
Cohesion: 0.33
Nodes (5): @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, typescript-eslint

### Community 58 - "ErrorBoundary.tsx"
Cohesion: 0.22
Nodes (3): ErrorBoundary, Props, State

### Community 59 - "avatar.tsx"
Cohesion: 0.40
Nodes (4): @radix-ui/react-avatar, Avatar, AvatarFallback, AvatarImage

### Community 60 - "indexnow.mjs"
Cohesion: 0.22
Nodes (9): changed, current, expectedSitemap, fileFor(), key, previous, removed, signature() (+1 more)

### Community 61 - "PropertyCard.tsx"
Cohesion: 0.13
Nodes (15): Blog, BlogCardMinimal(), BlogCardMinimalProps, Testimonial, TestimonialBreak(), TestimonialBreakProps, OptimizedImage, OptimizedImageProps (+7 more)

### Community 66 - "routes.ts"
Cohesion: 0.47
Nodes (3): OurServices(), getBlogUrl(), ROUTES

### Community 67 - "generate-sitemap.ts"
Cohesion: 0.22
Nodes (4): @supabase/supabase-js, SitemapEntry, staticEntries, today

### Community 69 - "useIsMobile"
Cohesion: 0.38
Nodes (5): CustomCursor(), getTransactionTypeLabel(), useIsMobile(), useProperty(), PropertyDetail()

### Community 70 - "react"
Cohesion: 0.13
Nodes (13): @radix-ui/react-scroll-area, react, react-day-picker, MultiSelectCheckbox(), MultiSelectCheckboxProps, Badge(), BadgeProps, badgeVariants (+5 more)

### Community 71 - "dropdown-menu.tsx"
Cohesion: 0.22
Nodes (8): @radix-ui/react-dropdown-menu, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent, DropdownMenuSubTrigger

### Community 82 - "breadcrumb.tsx"
Cohesion: 0.22
Nodes (8): @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 83 - "Auth.tsx"
Cohesion: 0.29
Nodes (6): @radix-ui/react-checkbox, zod, Auth, Voi Luxury Real Estate Logo (Auth Variant), Checkbox, Auth()

### Community 84 - "AuthContext.tsx"
Cohesion: 0.29
Nodes (5): MaintenanceCheck(), MaintenanceCheckProps, AuthContext, AuthContextType, AuthProvider()

### Community 85 - "CustomVideoPlayer.tsx"
Cohesion: 0.40
Nodes (3): @radix-ui/react-slider, CustomVideoPlayerProps, Slider

### Community 88 - "sonner.tsx"
Cohesion: 0.50
Nodes (3): next-themes, Toaster(), ToasterProps

### Community 89 - "radio-group.tsx"
Cohesion: 0.50
Nodes (3): @radix-ui/react-radio-group, RadioGroup, RadioGroupItem

### Community 90 - "resizable.tsx"
Cohesion: 0.50
Nodes (3): react-resizable-panels, ResizableHandle(), ResizablePanelGroup()

## Knowledge Gaps
- **32 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+27 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 522 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `BlogsManagement.tsx`, `App.tsx`, `StatsOverlay.tsx`, `Experience.tsx`, `hooks/use-toast.ts`, `PropertiesManagement.tsx`, `TurkishCitizenship.tsx`, `Dashboard.tsx`, `package.json`, `sidebar.tsx`, `drawer.tsx`, `municipalities.ts`, `BlogDetail.tsx`, `carousel.tsx`, `MapPicker.tsx`, `PropertiesMap.tsx`, `useProperties.ts`, `Form Components`, `ShatterHero.tsx`, `Charts Data Visualization`, `command.tsx`, `Properties.tsx`, `class-variance-authority`, `RichTextEditor.tsx`, `Property`, `Navigation Menu Component`, `QuickFilterBar.tsx`, `cn`, `react-i18next`, `input-otp.tsx`, `client.ts`, `RevealOnScroll.tsx`, `Properties.tsx`, `lucide-react`, `ContactSubmissions.tsx`, `ErrorBoundary.tsx`, `avatar.tsx`, `PropertyCard.tsx`, `useIsMobile`, `dropdown-menu.tsx`, `breadcrumb.tsx`, `Auth.tsx`, `AuthContext.tsx`, `CustomVideoPlayer.tsx`, `radio-group.tsx`, `progress.tsx`, `StatementSection.tsx`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _32 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `BlogsManagement.tsx`, `Experience.tsx`, `hooks/use-toast.ts`, `PropertiesManagement.tsx`, `TurkishCitizenship.tsx`, `Dashboard.tsx`, `package.json`, `sidebar.tsx`, `municipalities.ts`, `BlogDetail.tsx`, `carousel.tsx`, `Button`, `MapPicker.tsx`, `PropertiesMap.tsx`, `ShatterHero.tsx`, `command.tsx`, `Properties.tsx`, `RichTextEditor.tsx`, `Property`, `Navigation Menu Component`, `QuickFilterBar.tsx`, `RestoreHiddenOptions.tsx`, `cn`, `services/index.ts`, `react-i18next`, `input-otp.tsx`, `client.ts`, `Properties.tsx`, `FaqList.tsx`, `ContactSubmissions.tsx`, `ErrorBoundary.tsx`, `PropertyCard.tsx`, `routes.ts`, `react`, `dropdown-menu.tsx`, `breadcrumb.tsx`, `Auth.tsx`, `CustomVideoPlayer.tsx`, `radio-group.tsx`, `resizable.tsx`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `constants/property.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `BlogsManagement.tsx`, `hooks/use-toast.ts`, `PropertiesManagement.tsx`, `TurkishCitizenship.tsx`, `Dashboard.tsx`, `sidebar.tsx`, `drawer.tsx`, `carousel.tsx`, `MapPicker.tsx`, `Form Components`, `ShatterHero.tsx`, `Charts Data Visualization`, `command.tsx`, `Properties.tsx`, `class-variance-authority`, `Navigation Menu Component`, `QuickFilterBar.tsx`, `input-otp.tsx`, `RevealOnScroll.tsx`, `Properties.tsx`, `ContactSubmissions.tsx`, `avatar.tsx`, `PropertyCard.tsx`, `react`, `dropdown-menu.tsx`, `breadcrumb.tsx`, `Auth.tsx`, `CustomVideoPlayer.tsx`, `radio-group.tsx`, `resizable.tsx`, `progress.tsx`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13105413105413105 - nodes in this community are weakly interconnected._