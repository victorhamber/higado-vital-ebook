# Hígado Vital - Recetario de Alimentación Vital - Ebook Digital

## Design Guidelines

### Design References
- **Premium cookbook websites**: Clean, elegant layouts with food photography
- **Style**: Warm Natural + Elegant Minimalism + Health-focused

### Color Palette
- Primary: #2D5016 (Deep Forest Green - nature/health)
- Secondary: #F5F0E8 (Warm Cream - background)
- Accent: #C4883A (Golden Honey - highlights/CTAs)
- Dark: #1A1A1A (Rich Black - text)
- Light: #FFFFFF (White - cards)
- Muted: #8B9A7E (Sage Green - secondary text)
- Chapter1: #D4763C (Warm Orange - Sopas)
- Chapter2: #2E86AB (Ocean Blue - Pescados)
- Chapter3: #C44536 (Warm Red - Pollo)
- Chapter4: #5B8C3E (Fresh Green - Ensaladas)
- Chapter5: #8B6DB0 (Soft Purple - Misceláneos)

### Typography
- Headings: Playfair Display (serif, elegant)
- Body: Inter (clean, readable)

### Key Component Styles
- Recipe cards: White bg, subtle shadow, rounded-xl, hover lift
- Chapter headers: Full-width banner with gradient overlay
- Navigation: Sticky top bar with smooth scroll

### Images to Generate
1. **hero-banner-healthy-food.jpg** - Beautiful overhead shot of Mediterranean healthy food spread on wooden table (1024x576)
2. **chapter-soups-creams.jpg** - Warm bowl of vegetable cream soup with herbs (1024x576)
3. **chapter-seafood.jpg** - Fresh grilled shrimp and salmon with lemon and herbs (1024x576)
4. **chapter-chicken.jpg** - Grilled chicken breast with fresh vegetables and herbs (1024x576)
5. **chapter-salads.jpg** - Colorful Mediterranean salad with fresh ingredients (1024x576)
6. **chapter-misc.jpg** - Healthy breakfast spread with oatmeal, fruits and smoothie (1024x576)

---

## Development Tasks

### Files to Create/Modify (max 8 files)
1. **src/pages/Index.tsx** - Main ebook page with all sections (hero, author note, chapters, recipes, glossary)
2. **src/data/recipes.ts** - All recipe data structured by chapters
3. **src/components/HeroSection.tsx** - Hero banner with title and author info
4. **src/components/RecipeCard.tsx** - Individual recipe card component
5. **src/components/ChapterSection.tsx** - Chapter section with header and recipe grid
6. **src/components/TableOfContents.tsx** - Interactive table of contents
7. **src/components/GlossarySection.tsx** - Glossary and recommendations section
8. **src/index.css** - Custom styles, fonts, animations