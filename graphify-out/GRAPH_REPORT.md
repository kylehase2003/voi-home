# Graph Report - voi home website  (2026-12-14)

## Corpus Check
- 245 files · ~147,435 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .css 2, .lock 1)

## Summary
- 1299 nodes · 3237 edges · 88 communities (67 shown, 21 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5d78acb5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- BlogsManagement.tsx
- dependencies
- constants/property.ts
- App.tsx
- StatsOverlay.tsx
- Button
- hooks/use-toast.ts
- services/index.ts
- TurkishCitizenship.tsx
- SEOHead.tsx
- package.json
- sidebar.tsx
- MagazineManagement.tsx
- guides/index.ts
- municipalities.ts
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
- utils.ts
- Project Setup Docs
- Charts Data Visualization
- cn
- Properties.tsx
- types.ts
- Contact Reply Email Function
- TypeScript Root Config
- class-variance-authority
- RichTextEditor.tsx
- Property
- PropertiesManagement.tsx
- context-menu.tsx
- Dashboard.tsx
- Build Scripts
- menubar.tsx
- scroll-area.tsx
- Contact Email Function
- Voi Home — Voice
- react-i18next
- input-otp.tsx
- Partners.tsx
- RevealOnScroll.tsx
- Properties.tsx
- CLAUDE.md
- SEOHead.tsx
- ImageUpload.tsx
- Pill Picker Component
- Vite Build Config
- useCustomOptions.ts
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
- NotFound.tsx
- radio-group.tsx
- resizable.tsx
- Favicon Assets
- Crawler Configuration
- OG Social Share Image (Mr. Property Brand — Outdated)
- Aspect Ratio Component
- Collapsible Component
- Tailwind Configuration
- Placeholder Image
- Project README
- config.ts
- progress.tsx
- 20261214120000_magazine_issues.sql
- react

## God Nodes (most connected - your core abstractions)
1. `cn()` - 237 edges
2. `react` - 104 edges
3. `lucide-react` - 82 edges
4. `react-i18next` - 73 edges
5. `Button` - 49 edges
6. `react-router-dom` - 43 edges
7. `Header()` - 32 edges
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
- `ComingSoon()` --calls--> `whatsappLink()`  [EXTRACTED]
  src/pages/ComingSoon.tsx → src/lib/whatsapp.ts
- `Services()` --calls--> `FaqTeaser()`  [EXTRACTED]
  src/pages/Services.tsx → src/components/faq/FaqTeaser.tsx

## Import Cycles
- 2-file cycle: `src/components/dashboard/DashboardSidebar.tsx -> src/pages/dashboard/Dashboard.tsx -> src/components/dashboard/DashboardSidebar.tsx`

## Communities (88 total, 21 thin omitted)

### Community 0 - "BlogsManagement.tsx"
Cohesion: 0.15
Nodes (27): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, sonner, LanguageTabs(), DialogContent, DialogHeader(), DialogTitle (+19 more)

### Community 1 - "dependencies"
Cohesion: 0.03
Nodes (74): dependencies, class-variance-authority, clsx, cmdk, date-fns, @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities (+66 more)

### Community 2 - "constants/property.ts"
Cohesion: 0.06
Nodes (32): @radix-ui/react-popover, @radix-ui/react-slider, CustomVideoPlayerProps, CITIES, fmt(), LAYOUTS, Option(), OTHER_AREAS (+24 more)

### Community 3 - "App.tsx"
Cohesion: 0.05
Nodes (41): next-themes, react-dom, @supabase/supabase-js, zod, SitemapEntry, staticEntries, today, About (+33 more)

### Community 4 - "StatsOverlay.tsx"
Cohesion: 0.29
Nodes (7): Stat, StatBand(), StatBandProps, Stat, StatsOverlay(), StatsOverlayProps, skipCountUp()

### Community 5 - "Button"
Cohesion: 0.16
Nodes (12): PartnerLogo, PartnerStrip(), PhotoScroller(), ProcessSteps(), ProcessStepsProps, Step, PropertyScrollShowcase(), Props (+4 more)

### Community 6 - "hooks/use-toast.ts"
Cohesion: 0.09
Nodes (32): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+24 more)

### Community 7 - "services/index.ts"
Cohesion: 0.13
Nodes (10): SERVICES_AR, SERVICES_EN, CONTENT, ServiceCategory, ServiceContent, ServiceLang, serviceLang(), ServiceSection (+2 more)

### Community 8 - "TurkishCitizenship.tsx"
Cohesion: 0.06
Nodes (37): lucide-react, PASSPORT_CREDIT, PassportMock(), DEFAULT_CATEGORY_LABELS, formatStatusValue(), formatTransactionValue(), HiddenDefaults, RestoreHiddenOptions() (+29 more)

### Community 9 - "SEOHead.tsx"
Cohesion: 0.17
Nodes (13): Blog, BlogCardMinimal(), BlogCardMinimalProps, Blog, BlogCategoryPicker(), GUIDES, mergeWithGuides(), DISTRICT_GUIDE_CATEGORY (+5 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (34): name, private, type, version, autoprefixer, clsx, date-fns, embla-carousel-auto-scroll (+26 more)

### Community 11 - "sidebar.tsx"
Cohesion: 0.12
Nodes (28): DashboardSidebar(), Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction (+20 more)

### Community 12 - "MagazineManagement.tsx"
Cohesion: 0.14
Nodes (26): AffectedProperty, DeleteConfirmDialog(), DeleteConfirmDialogProps, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter() (+18 more)

### Community 13 - "guides/index.ts"
Cohesion: 0.11
Nodes (13): howToBuy, offPlan, residencePermit, tapuGuide, dailyLife, europeanVsAsianSide, familyAreas, livingInIstanbul (+5 more)

### Community 14 - "municipalities.ts"
Cohesion: 0.16
Nodes (3): PhotoScrollerProps, MUNICIPALITIES, Municipality

### Community 15 - "Magazine.tsx"
Cohesion: 0.13
Nodes (13): dompurify, LanguageSwitcher(), LanguageSwitcherProps, DropdownMenuContent, DropdownMenuItem, ComingSoon(), SOCIALS, Article (+5 more)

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
Cohesion: 0.19
Nodes (19): react-router-dom, CitizenshipBanner(), ServicesIndex(), ServicesIndexProps, ServiceCard(), ServiceCardProps, ServicesCta(), ServicesCtaProps (+11 more)

### Community 22 - "MapPicker.tsx"
Cohesion: 0.10
Nodes (27): leaflet, open-location-code, @radix-ui/react-tabs, react-leaflet, LanguageTabsProps, DEFAULT_CENTER, isFullPlusCode(), isValidPlusCode() (+19 more)

### Community 23 - "PropertiesMap.tsx"
Cohesion: 0.14
Nodes (13): @maplibre/maplibre-gl-leaflet, OptimizedImage, OptimizedImageProps, LoadingSpinner(), LoadingSpinnerProps, compactPrice(), FitBoundsProps, groupIcon() (+5 more)

### Community 24 - "useProperties.ts"
Cohesion: 0.23
Nodes (13): FeaturedProperties(), TURKEY_FILTER, PropertyFiltersProps, Props, getCityAliases(), normalizeLocationText(), propertyMatchesCity(), useProperties() (+5 more)

### Community 25 - "Form Components"
Cohesion: 0.19
Nodes (12): @radix-ui/react-label, react-hook-form, FormControl, FormDescription, FormFieldContext, FormFieldContextValue, FormItem, FormItemContext (+4 more)

### Community 26 - "utils.ts"
Cohesion: 0.10
Nodes (20): DeletableSelect(), DeletableSelectProps, MultiSelectCheckbox(), MultiSelectCheckboxProps, FilterOption, PropertyFilters(), ShatterHero(), SLOT() (+12 more)

### Community 27 - "Project Setup Docs"
Cohesion: 0.17
Nodes (8): Code Quality Guidelines, Google Analytics GA4 (G-ERQ8NMYJ6P), Google Tag Manager (GTM-T2QKMTMP), HTML Entry Point, Voi Home Logo — Apple Touch Icon, Voi Home Favicon 16x16, Supabase Cloud Backend, Voi Home Setup Checklist

### Community 28 - "Charts Data Visualization"
Cohesion: 0.23
Nodes (10): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartTooltipContent, getPayloadConfigFromPayload() (+2 more)

### Community 29 - "cn"
Cohesion: 0.07
Nodes (37): cmdk, @radix-ui/react-hover-card, @radix-ui/react-navigation-menu, vaul, AlertDialogOverlay, Command, CommandDialogProps, CommandEmpty (+29 more)

### Community 30 - "Properties.tsx"
Cohesion: 0.17
Nodes (14): @radix-ui/react-dialog, Header(), SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay (+6 more)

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

### Community 37 - "PropertiesManagement.tsx"
Cohesion: 0.16
Nodes (17): RichTextEditor(), getCityForDistrict(), AMENITY_ICON_OPTIONS, AMENITY_ICONS, CUSTOM_AMENITY_ICONS, DEFAULT_AMENITIES, formatStatus(), getAmenityIcon() (+9 more)

### Community 38 - "context-menu.tsx"
Cohesion: 0.18
Nodes (10): @radix-ui/react-context-menu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut() (+2 more)

### Community 39 - "Dashboard.tsx"
Cohesion: 0.17
Nodes (13): DashboardSidebarProps, SidebarProvider, SidebarTrigger, useAuth(), Dashboard(), DashboardTab, tabTitles, DashboardOverview() (+5 more)

### Community 40 - "Build Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, lint, prebuild, predev, preview

### Community 41 - "menubar.tsx"
Cohesion: 0.15
Nodes (12): @radix-ui/react-menubar, Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator (+4 more)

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
Cohesion: 0.21
Nodes (6): react-i18next, Footer(), MapSection(), absolute(), SEOHead(), TeamMember

### Community 46 - "input-otp.tsx"
Cohesion: 0.33
Nodes (5): input-otp, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

### Community 47 - "Partners.tsx"
Cohesion: 0.25
Nodes (12): PropertyCard(), Alert, AlertDescription, AlertTitle, alertVariants, Card, CardContent, CardDescription (+4 more)

### Community 48 - "RevealOnScroll.tsx"
Cohesion: 0.10
Nodes (18): AboutHero(), AboutHeroProps, FounderProfileProps, ManifestoItem, ManifestoList(), ManifestoListProps, ServiceRow, ServicesRowsProps (+10 more)

### Community 49 - "Properties.tsx"
Cohesion: 0.15
Nodes (13): react-day-picker, ButtonProps, buttonVariants, Calendar(), CalendarProps, Pagination(), PaginationContent, PaginationEllipsis() (+5 more)

### Community 51 - "SEOHead.tsx"
Cohesion: 0.27
Nodes (8): react-helmet-async, Crumb, ORG_ID, SEOHeadProps, SITE_URL, findGuide(), Blog, BlogDetail()

### Community 52 - "ImageUpload.tsx"
Cohesion: 0.29
Nodes (6): ImageUpload(), ImageUploadProps, MultiImageUpload(), MultiImageUploadProps, SortableImageProps, compressImage()

### Community 53 - "Pill Picker Component"
Cohesion: 0.50
Nodes (4): pillClass(), PillOption, PillPicker(), PillPickerProps

### Community 54 - "Vite Build Config"
Cohesion: 0.50
Nodes (3): lovable-tagger, vite, @vitejs/plugin-react-swc

### Community 55 - "useCustomOptions.ts"
Cohesion: 0.22
Nodes (9): AffectedProperty, CATEGORY_CONFIGS, CategoryConfig, DEFAULT_OPTIONS, DeleteConfirmation, mapStorageKeyToCategory(), OptionsState, STORAGE_KEYS (+1 more)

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
Cohesion: 0.18
Nodes (9): Testimonial, TestimonialBreak(), TestimonialBreakProps, constructionStatusTranslations, locationTranslations, propertyTypeTranslations, statusTranslations, getTranslatedContent() (+1 more)

### Community 63 - "breadcrumb.tsx"
Cohesion: 0.22
Nodes (8): @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 64 - "Links.tsx"
Cohesion: 0.36
Nodes (6): Voi Logo (White/Light Variant, PNG), Voi Logo (White Variant, PNG), TikTokIcon(), TikTokIconProps, Links(), WhatsAppGlyph()

### Community 66 - "ResponsiveTable.tsx"
Cohesion: 0.29
Nodes (6): MobileCard(), MobileCardProps, MobileCardRow(), MobileCardRowProps, ResponsiveTable(), ResponsiveTableProps

### Community 67 - "avatar.tsx"
Cohesion: 0.40
Nodes (4): @radix-ui/react-avatar, Avatar, AvatarFallback, AvatarImage

### Community 70 - "radio-group.tsx"
Cohesion: 0.50
Nodes (3): @radix-ui/react-radio-group, RadioGroup, RadioGroupItem

### Community 71 - "resizable.tsx"
Cohesion: 0.50
Nodes (3): react-resizable-panels, ResizableHandle(), ResizablePanelGroup()

### Community 89 - "react"
Cohesion: 0.19
Nodes (5): react, CustomCursor(), FeatureRowProps, StatementSectionProps, useIsMobile()

## Knowledge Gaps
- **31 isolated node(s):** `autoprefixer`, `embla-carousel-auto-scroll`, `eslint`, `@hookform/resolvers`, `mapbox-gl` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 537 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `BlogsManagement.tsx`, `constants/property.ts`, `App.tsx`, `StatsOverlay.tsx`, `Button`, `hooks/use-toast.ts`, `TurkishCitizenship.tsx`, `SEOHead.tsx`, `package.json`, `sidebar.tsx`, `MagazineManagement.tsx`, `municipalities.ts`, `Magazine.tsx`, `carousel.tsx`, `Button`, `MapPicker.tsx`, `PropertiesMap.tsx`, `useProperties.ts`, `Form Components`, `utils.ts`, `Charts Data Visualization`, `cn`, `Properties.tsx`, `class-variance-authority`, `RichTextEditor.tsx`, `Property`, `PropertiesManagement.tsx`, `context-menu.tsx`, `Dashboard.tsx`, `menubar.tsx`, `scroll-area.tsx`, `react-i18next`, `input-otp.tsx`, `Partners.tsx`, `RevealOnScroll.tsx`, `Properties.tsx`, `SEOHead.tsx`, `ImageUpload.tsx`, `useCustomOptions.ts`, `dropdown-menu.tsx`, `PropertyCard.tsx`, `breadcrumb.tsx`, `ResponsiveTable.tsx`, `avatar.tsx`, `NotFound.tsx`, `radio-group.tsx`, `progress.tsx`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **What connects `autoprefixer`, `embla-carousel-auto-scroll`, `eslint` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `BlogsManagement.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14615384615384616 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.02702702702702703 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `TurkishCitizenship.tsx` to `BlogsManagement.tsx`, `constants/property.ts`, `App.tsx`, `Button`, `hooks/use-toast.ts`, `services/index.ts`, `SEOHead.tsx`, `package.json`, `sidebar.tsx`, `MagazineManagement.tsx`, `municipalities.ts`, `Magazine.tsx`, `carousel.tsx`, `Button`, `MapPicker.tsx`, `PropertiesMap.tsx`, `utils.ts`, `cn`, `Properties.tsx`, `RichTextEditor.tsx`, `Property`, `PropertiesManagement.tsx`, `context-menu.tsx`, `Dashboard.tsx`, `menubar.tsx`, `react-i18next`, `input-otp.tsx`, `Partners.tsx`, `Properties.tsx`, `SEOHead.tsx`, `ImageUpload.tsx`, `dropdown-menu.tsx`, `PropertyCard.tsx`, `breadcrumb.tsx`, `Links.tsx`, `NotFound.tsx`, `radio-group.tsx`, `resizable.tsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `constants/property.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05975609756097561 - nodes in this community are weakly interconnected._