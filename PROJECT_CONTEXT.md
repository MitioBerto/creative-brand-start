# PROJECT_CONTEXT.md — BRANDLAUNCH Technical Context & Reference

> **NOTICE FOR AI CODING ASSISTANTS & DEVELOPERS:**
> This document represents the architectural snapshot and functional reference for **BrandLaunch**.
> It is an **active project under continuous development**.
> Use this document to understand existing working features before making modifications.
> When a new user prompt explicitly requests a change or new feature, follow the new instructions while preserving unrelated working systems.

---

## 1. PROJECT PURPOSE

**BrandLaunch** is a bilingual (ES / EN) digital platform designed to help creators, founders, and designers turn a fashion brand idea into real, manufacturable products and scale their fashion brands.

The application guides users through:
1. **Brand Identity & Concept**: Establishing the universe, naming, and aesthetic direction.
2. **Product Specification (Guided Path)**: Defining real technical garment/accessory specifications (pieces, cuts, fabric weights/GSM, materials, hardware, finishes, launch formats, and manufacturing models).
3. **Creative Workspace (Personalized Path)**: An open multi-tool studio for in-depth fashion brand building (Inspiration, Product, Production, Suppliers, Brand, Business, and Website).

---

## 2. ARCHITECTURE MAP

```
BrandLaunch
│
├── Configuration & i18n
│   ├── src/config/brand.ts          # Identity, metadata, global route definitions, locales
│   ├── src/i18n/LocaleProvider.tsx  # React Context for ES/EN locale state with localStorage persistence
│   └── src/i18n/translations.ts    # Comprehensive dictionary for all static UI strings
│
├── Authentication & Security
│   ├── src/lib/firebase.ts          # Firebase app singleton, Auth instance, Google Provider
│   ├── src/lib/auth-context.tsx     # AuthProvider & useAuth hook (Email/Pass, Google, Reset, SignOut)
│   ├── src/components/auth/AuthCard.tsx # Unified signin/signup/forgot tabbed modal card
│   ├── src/routes/auth.tsx          # Standalone authentication route (/auth?mode=signin|signup|forgot)
│   └── src/routes/sign-in.tsx       # Redirect helper routing to /auth?mode=signin
│
├── Navigation & Landing
│   ├── src/routes/__root.tsx        # Root layout, HTML meta/fonts, QueryClient, Locale & Auth Providers
│   ├── src/routes/index.tsx         # Landing page (Hero, Concept, Value Prop, CTA)
│   ├── src/components/brand/        # BrandLogo, BrandButton, Intro, LocaleSwitch, SiteNav, SiteFooter
│   └── src/routes/get-started.tsx   # Path selection screen (/get-started) choosing Guided vs Personalized
│
├── Guided Path (10-Step Interactive Specification)
│   ├── src/routes/guided.tsx        # Guided orchestrator managing phases: 'questions' | 'transition' | 'dossier'
│   ├── src/data/guidedData.ts       # 10-step branch trees per sector, question schemas & glossary definitions
│   ├── src/types/guided.ts          # TypeScript interfaces (GuidedAnswers, TechnicalTerm, GuidedQuestionConfig)
│   ├── src/components/guided/
│   │   ├── QuestionCard.tsx         # Responsive question card with selection grid, custom inputs & glossary triggers
│   │   ├── TermModal.tsx            # Beginner-friendly modal explaining technical jargon (GSM, MOQ, Selvedge, etc.)
│   │   ├── CompletionTransition.tsx # Transition screen with two active paths: "Ver resumen" or "Continuar con Personalized"
│   │   └── BrandDossier.tsx         # Final production spec sheet / brand summary with export and continue actions
│
├── Personalized Path (Open Creative Studio)
│   ├── src/routes/personalized.tsx  # Workspace shell (/personalized) managing projects, chats & tools
│   ├── src/types/personalized.ts    # Tool definitions (4 visible in V1), Project & Chat interfaces
│   └── src/components/personalized/
│       ├── PersonalizedSidebar.tsx  # Left navigation (4 tools, Project list, +New Project, Project Chats, +New Chat)
│       ├── PersonalizedHeader.tsx   # Top title bar displaying active project & tool pill
│       ├── PersonalizedCanvas.tsx   # Central stage rendering tool placeholders or project empty state
│       └── PersonalizedComposer.tsx # Bottom chat / instruction composer input (visual placeholder)
│
└── Shared UI & Styling
    ├── src/styles.css               # Tailwind CSS v4 design tokens (monochrome luxury editorial palette)
    └── src/components/ui/           # shadcn / Radix UI primitive components
```

---

## 3. MAIN AREAS & WORKING ROUTES

| Route | File | Description | Access |
|---|---|---|---|
| `/` | `src/routes/index.tsx` | Landing page with animated intro, hero, value propositions, and direct CTAs. | Public |
| `/auth` | `src/routes/auth.tsx` | Dedicated auth page rendering `AuthCard` (Sign In, Sign Up, Forgot Password). | Public |
| `/sign-in` | `src/routes/sign-in.tsx` | Convenience route that automatically redirects to `/auth?mode=signin`. | Public |
| `/get-started` | `src/routes/get-started.tsx` | Selection hub allowing logged-in users to pick **Guided [01]** or **Personalized [02]**. | Protected |
| `/guided` | `src/routes/guided.tsx` | 10-step questionnaire → Transition options → Dossier summary. | Protected |
| `/personalized` | `src/routes/personalized.tsx` | Full-screen multi-tool brand building workspace. | Protected |

---

## 4. AUTHENTICATION SYSTEM

- **Provider**: Firebase Authentication (`firebase/auth`).
- **Methods Implemented**:
  1. **Google Sign-In**: Popup flow with `GoogleAuthProvider` (`prompt: "select_account"`).
  2. **Email & Password**: Registration (`createUserWithEmailAndPassword` + `updateProfile`) and Login (`signInWithEmailAndPassword`).
  3. **Password Reset**: `sendPasswordResetEmail` flow with localized user messaging.
  4. **Session Persistence & Sign Out**: Handled reactively via `onAuthStateChanged` in `AuthProvider` (`src/lib/auth-context.tsx`).
- **Route Protection**: Protected routes (`/get-started`, `/guided`, `/personalized`) check `user` and redirect to `/auth?mode=signup` if unauthenticated.

---

## 5. GUIDED PATH DETAILS

- **Questions**: Exactly 10 progressive steps tailored dynamically by sector and garment:
  - **Step 0**: Sector Selection (Apparel / Calzado / Alta costura / Marroquinería / Joyería).
  - **Step 1**: Target Piece Selection (T-shirt, Hoodie, Jeans, Jacket, Dress, Pants, etc.).
  - **Steps 2–5**: Technical Specifications (Fit/Silhouette, Fabric Weight/Structure, Material, Details & Finishes).
  - **Steps 6–9**: Production & Business Model (Launch Format, Production Model/Pre-order, Order Quantities/MOQ, Manufacturing Origin).
- **Technical Glossary (ⓘ Modals)**: Integrated explanations for terms like *GSM*, *MOQ*, *Selvedge*, *French Terry*, *Pre-order*, *Vermeil*, *Lost-wax casting*, etc.
- **Custom Input**: "Otro / Otra" options trigger inline text inputs without leaving the question flow.
- **Completion Flow**:
  - Completing Step 9 triggers `CompletionTransition` with **TWO active unlocked options**:
    1. **Option 1 ("Ver resumen de mi marca")**: Opens `BrandDossier` summarizing the piece's specs with an active "Continuar con Personalized" button.
    2. **Option 2 ("Continuar mi marca con Personalized")**: Bypasses the summary and navigates directly to `/personalized`.

---

## 6. PERSONALIZED WORKSPACE DETAILS

- **Access**: Accessible either directly from `/get-started` (Option 02) or immediately following Guided completion.
- **Core Architecture: Project & Folder Container Model**:
  - **Project = Main Workspace / Container**: A Project represents the user's specific brand, collection, or workspace.
  - **Folders = 1-Level Deep Organizers (Optional)**: Folders belong to a specific project. They allow grouping chats into thematic buckets (e.g., "Summer Drop", "Winter Drop", "Sneakers"). Nested sub-folders are deliberately avoided to maintain simplicity.
  - **Chat Moving (Drag & Drop)**: Chats belonging to a project can be dragged and dropped into any folder within the same project, moved between folders, or dropped back into the project root ("Direct chats") level. Cross-project moving is strictly prevented.
  - **Chat = Conversation Belonging Exclusively to a Project**: Chats **NEVER** exist independently. Every chat must have a valid `projectId` and an optional `folderId` (`string | null`).
  - **Folder Deletion Safe Behavior**: When a Folder is deleted, its associated chats are **NOT** deleted; their `folderId` is reset to `null` so they return cleanly to the Project root level.
  - **Project Deletion**: Deleting a Project permanently removes the project, all its folders, and all its chats.
  - **Hierarchy**:
    ```
    USER
      └── PROJECT (e.g., "My Brand", "Summer Drop")
            ├── FOLDERS (e.g., "Outerwear", "Footwear") [Optional]
            │     └── Chats (e.g., "Trench Coat Specs", "Leather sourcing")
            ├── Direct / Root Chats (e.g., "First ideas", "New collection")
            ├── Inspiration (Tool placeholder)
            ├── Suppliers (Tool placeholder)
            ├── Production (Tool placeholder)
            └── Website (Tool placeholder)
    ```
- **Structure & Components**:
  - **Left Sidebar**:
    - **+ New Chat**: Creates a new conversation inside the currently active project (and inside the active folder if one is selected).
    - **Tools Section (4 Visible in V1)**:
      1. `inspiration`: Visual research, moodboards & aesthetic references.
      2. `suppliers`: Fabric mills, trim vendors & verified workshops.
      3. `production`: Manufacturing batches, lead times & quality control.
      4. `website`: E-commerce architecture, launch pages & digital storefront.
      *(Note: `product`, `brand`, and `business` are temporarily hidden from the V1 sidebar UI, with concepts preserved in architecture).*
    - **Projects Section**:
      - Displays all user projects with a subtle active state indicator.
      - Every project has a subtle **×** delete button (revealed on hover).
      - Clicking a project selects it and reveals its nested list of **Folders** and **Chats**.
      - Clicking **+ New Project** opens a clean modal asking for the project name.
      - Clicking **+ Folders** under the active project opens a clean modal asking for the folder name.
      - Each folder has an **+** button to add a chat directly to it, and a **×** button to delete the folder (safely moving chats to project level).
  - **Top Bar**: Active project name, active tool indicator with clear filter action, and mobile menu toggle.
  - **Central Canvas**: Renders tool placeholders, active project empty state, or empty workspace prompt. No fake AI content or mock messages are rendered.
  - **Bottom Composer**: Visual input bar for message drafting (AI backend not yet connected in V1).
- **Data Persistence**:
  - Scoped to the authenticated user via `localStorage` keys:
    - `brandlaunch.personalized.projects.${user.uid}`
    - `brandlaunch.personalized.folders.${user.uid}`
    - `brandlaunch.personalized.chats.${user.uid}`
  - Automatically loads and synchronizes user state across sessions. Persistent cloud storage is planned for future backend integration.

---

## 7. LANGUAGE SYSTEM (i18n)

- **Supported Locales**: Spanish (`es`) and English (`en`).
- **Default Locale**: `en` (configurable in `src/config/brand.ts`).
- **Context & Hook**: `LocaleProvider` and `useLocale()` from `src/i18n/LocaleProvider.tsx`.
- **Persistence**: Saved to `window.localStorage` under key `"brandlaunch.locale"` and sets `document.documentElement.lang`.
- **Translations File**: `src/i18n/translations.ts` provides typed dictionary objects consumed via `t`.

---

## 8. CURRENT VS FUTURE STATE

### Currently Implemented
- Full responsive landing page with animated brand intro and editorial layout.
- Firebase Authentication (Google popup, Email/Password, Forgot password, Sign out).
- Path Selection (`/get-started`) for choosing between Guided and Personalized.
- 10-step Guided questionnaire with dynamic branching, technical glossary modals, custom input fields, and brand dossier generation.
- Two unlocked navigation paths from Guided to Personalized.
- **Personalized Workspace (V1)**:
  - 4 visible tools: Inspiration, Suppliers, Production, and Website.
  - Product, Brand, and Business hidden from the V1 sidebar.
  - Project creation (+ New Project modal), selection, and deletion (with confirmation modal).
  - Project-based chat organization (chats belong to projects, cannot exist independently).
  - Project and chat persistence in local storage per user account.
  - Clean empty states and visual composer.
- Complete bilingual ES / EN translation coverage across all screens and modals.

### Currently in Development
- Refining technical dossier exports (PDF / JSON download).
- Enhancing project management and workspace filters.

### Future / Planned Features (Do not implement until explicitly requested)
- AI model integration for real-time generative chat and tech pack generation.
- Knowledge base and contextual memory per project.
- Fashion research & verified supplier database connection.
- Automated cost margin & unit economics calculators.
- Moodboard image generation and aesthetic reference scrapers.
- E-commerce website exporter / integrations.
- Persistent cloud-hosted database (e.g. Firestore) for multi-device synchronization.

---

## 9. DEVELOPMENT RULES FOR AI AGENTS

1. **Preserve Working Features**: Do not rewrite, break, or delete working components unless explicitly instructed.
2. **Inspect Before Modifying**: Always read the relevant files before editing.
3. **Preserve Firebase & Auth**: Never alter Firebase configuration or auth methods without explicit instructions.
4. **Preserve Navigation & Routing**: Keep TanStack Router file routes intact and in sync with `src/routeTree.gen.ts`.
5. **Preserve Bilingual Support**: Always maintain both English and Spanish translations in new or edited UI text.
6. **Smallest Safe Changes**: When implementing a requested feature or fix, make minimal, surgical edits.
7. **No Unsolicited Inventions**: Do not add unrequested pages, sidebars, or mock backend services.
8. **Verify Builds & Lints**: Always verify changes using `lint_applet` and `compile_applet`.
9. **Update This Document**: When making structural or architectural modifications, update `PROJECT_CONTEXT.md` accordingly.
