# Tommy's JSON Generator

Data Pack, Resource Pack, and Modded JSON Generators and Guides for **Minecraft**, **NeoForge**, and **Loot Table Modifier**.

[![Available on GitHub](https://rawcdn.githack.com/intergrav/devins-badges/1aec26abb75544baec37249f42008b2fcc0e731f/assets/cozy/available/github_vector.svg)](https://github.com/thomasglasser/Tommys-Json-Generator)
[![Read the Documentation](https://rawcdn.githack.com/intergrav/devins-badges/1aec26abb75544baec37249f42008b2fcc0e731f/assets/cozy/documentation/ghpages_vector.svg)](https://jsons.thomasglasser.dev/guides/using/)
[![Discord](https://rawcdn.githack.com/intergrav/devins-badges/1aec26abb75544baec37249f42008b2fcc0e731f/assets/cozy/social/discord-singular_vector.svg)](https://discord.gg/Vd6yX2ngWX)

🌐 **Live Site:** [jsons.thomasglasser.dev](https://jsons.thomasglasser.dev/)

---

## 📁 Repository Overview

```
Tommys-Json-Generator/
├── .github/workflows/
│   ├── deploy.yml                  # Builds & deploys static site to GitHub Pages
│   └── sync-upstream.yml           # Upstream sync workflow with misode/misode.github.io
├── public/
│   ├── images/                     # UI icons, container textures, & Minecraft dialog assets
│   └── mcdoc/                      # Modded mcdoc schema definitions
│       ├── neoforge.mcdoc          # NeoForge modifiers & data maps
│       └── loot-table-modifier.mcdoc
├── src/
│   ├── app/
│   │   ├── components/             # Preact UI, mcdoc renderer, project panel, & 2D/3D previews
│   │   ├── contexts/               # Theme, locale, project, Spyglass, & version contexts
│   │   ├── pages/                  # Generators, guides, customized worlds, & tools
│   │   └── services/               # Data fetching, Spyglass integration, & zip pack export
│   ├── guides/                     # Markdown guides (using)
│   ├── locales/                    # Multi-language UI & generator translation strings
│   ├── config.json                 # Supported Minecraft versions, languages, & generator configs
│   └── styles/                     # Tailwind & custom editor styling
├── package.json                    # Dependencies and npm scripts
└── vite.config.js                  # Vite build configuration
```

---

## 🛠 Key Features

* **Vanilla & Modded Generators**: Schema-validated editors powered by [Spyglass `mcdoc`](https://spyglassmc.com/user/mcdoc/) for all vanilla Minecraft generators alongside NeoForge modifiers/data maps and Loot Table Modifier.
* **In-Browser Project System**: Save multiple files into projects with cross-file ID autocompletion and export complete Data Pack `.zip` archives directly from the browser.
* **Data Pack Guides**: Built-in step-by-step guides in [`src/guides/`](src/guides/) covering general generator usage and data pack creation.

---

## 🚀 Development & Contributing

Built with [Preact](https://preactjs.com/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), and [Vite](https://vitejs.dev/).

### Local Setup
1. Make sure you have [Node.js](https://nodejs.org/), `npm`, and [Git](https://git-scm.com/) installed.
2. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```

### Common Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Starts the local Vite development server |
| `npm run build` | Type-checks with `tsc` and builds production assets to `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across `.ts` and `.tsx` source files |

### Adding or Updating Guides
1. Add or edit a Markdown file in [`src/guides/`](src/guides/) (the filename becomes its URL slug).
2. Include YAML frontmatter (`title`, `versions`, `tags`) at the top of the file; inspect [`src/guides/using.md`](src/guides/using.md) for formatting.
3. For version-conditional content, use Spyglass/Misode version tags:
   ```text
   {#[1.21] This text only shows when 1.21 is selected #}
   Selected version: {#version#}, pack format: {#pack_format#}
   ```

### Adding Modded Generators
1. Add or update definitions in `public/mcdoc/<dependency>.mcdoc` following the [mcdoc specification](https://spyglassmc.com/user/mcdoc/).
2. Register each generator entry in [`src/config.json`](src/config.json) with its `dependency` set to the `.mcdoc` filename.
3. Add translation keys (`generator.<id>` and `partner.<dependency>`) in [`src/locales/en.json`](src/locales/en.json).

### Forking
You may fork this repository under the MIT License to host your own generator site. Before publishing:
1. Update `SOURCE_REPO_URL` in [`src/app/Utils.ts`](src/app/Utils.ts).
2. Remove or replace the Google Analytics snippet in [`index.html`](index.html) (or stub `window.gtag`), and remove `<Giscus />` / `<Supporters />` in [`src/app/pages/Home.tsx`](src/app/pages/Home.tsx) if not needed.
3. Update titles and branding in [`src/locales/en.json`](src/locales/en.json) and keep attribution in [`src/app/components/Footer.tsx`](src/app/components/Footer.tsx).

---

## 🔗 Links

* 🛠️ [Live JSON Generator](https://jsons.thomasglasser.dev/)
* 🌐 [Official Mineraculous Wiki](https://mineraculous.wiki.thomasglasser.dev/)
* 🧩 [Addon-MDK](https://github.com/Mineraculous/Addon-MDK)
* 🎨 [Templates (Blockbench Models)](https://github.com/Mineraculous/Templates)
* 📦 [Resources (Public Mod Assets & Data)](https://github.com/Mineraculous/Resources)
* 💬 [Discord Community](https://discord.gg/Vd6yX2ngWX)

---

## 📄 License

Licensed under the [MIT License](LICENSE), forked from [misode/misode.github.io](https://github.com/misode/misode.github.io).
