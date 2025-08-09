# 🎨 Sample Animations

A collection of stunning animation components built with Next.js, featuring an interactive radial orbital timeline and anime.js playground.

![Sample Animations Demo](https://img.shields.io/badge/Demo-Live-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-15.4.6-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-38B2AC)

## ✨ Features

### 🌌 Radial Orbital Timeline
- **Interactive Timeline**: Click nodes to expand detailed information
- **Auto-Rotating Animation**: Smooth orbital movement with pause on interaction
- **Energy Levels**: Visual progress bars showing completion percentage
- **Connected Nodes**: Navigate between related timeline items
- **Status Indicators**: Color-coded badges (Complete, In Progress, Pending)
- **Glassmorphism Design**: Modern backdrop blur effects
- **Smooth Transitions**: Fluid animations powered by CSS and React

### 🎯 Anime.js Playground
- **SVG Path Animation**: Car following circuit paths
- **Drawing Effects**: Animated path drawing with morphing
- **Scroll-Triggered Globe**: Interactive scroll-based animations
- **Text Animation**: Staggered character reveals
- **Multiple Examples**: Various animation techniques demonstrated

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sample-animations.git
   cd sample-animations
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📖 Usage

### Radial Orbital Timeline Component

```tsx
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";
import { Calendar, Code, FileText } from "lucide-react";

const timelineData = [
  {
    id: 1,
    title: "Planning",
    date: "Jan 2024",
    content: "Project planning and requirements gathering phase.",
    category: "Planning",
    icon: Calendar,
    relatedIds: [2],
    status: "completed" as const,
    energy: 100,
  },
  // ... more items
];

export default function MyTimeline() {
  return <RadialOrbitalTimeline timelineData={timelineData} />;
}
```

### Demo Component

```tsx
import { RadialOrbitalTimelineDemo } from "@/components/ui/demo";

export default function Page() {
  return <RadialOrbitalTimelineDemo />;
}
```

## 🎨 Components

### Core Components
- **`RadialOrbitalTimeline`** - Main timeline component
- **`RadialOrbitalTimelineDemo`** - Pre-configured demo
- **Shadcn UI Components** - Button, Badge, Card components

### Navigation
- **`/`** - Anime.js playground with various animation examples
- **`/timeline`** - Radial orbital timeline demo

## 🛠️ Tech Stack

- **Framework**: Next.js 15.4.6 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: 
  - Anime.js v3 (SVG and scroll animations)
  - CSS animations (orbital timeline)
  - React transitions
- **Icons**: Lucide React
- **UI Components**: Custom Shadcn UI implementation

## 📁 Project Structure

```
sample-animations/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Anime.js playground
│   │   ├── timeline/
│   │   │   └── page.tsx          # Radial timeline page
│   │   ├── globals.css           # Global styles + animations
│   │   └── layout.tsx            # Root layout
│   ├── components/
│   │   └── ui/
│   │       ├── radial-orbital-timeline.tsx  # Main component
│   │       ├── demo.tsx                     # Demo component
│   │       ├── button.tsx                   # Button component
│   │       ├── badge.tsx                    # Badge component
│   │       └── card.tsx                     # Card component
│   └── lib/
│       └── utils.ts              # Utility functions
├── package.json
└── README.md
```

## 🎯 Key Features Explained

### Interactive Timeline
- **Click any node** to expand with detailed information
- **Auto-rotation** stops when interacting, resumes when clicking background
- **Energy bars** show progress with smooth gradient animations
- **Connected nodes** pulse and highlight relationships

### Glassmorphism Design
- **Backdrop blur** effects for modern glass-like appearance
- **Semi-transparent** backgrounds with proper contrast
- **Smooth shadows** and rounded corners
- **Color-coded status** indicators

### Responsive & Accessible
- **Mobile-friendly** touch interactions
- **Keyboard navigation** support
- **High contrast** text with shadows for readability
- **Smooth animations** that respect reduced motion preferences

## 🚧 Customization

### Timeline Data Structure
```tsx
interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;  // Lucide React icon
  relatedIds: number[];     // Connected timeline items
  status: "completed" | "in-progress" | "pending";
  energy: number;           // 0-100 percentage
}
```

### Styling
- Modify `globals.css` for custom animations
- Update Tailwind classes in components
- Customize colors, spacing, and effects

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Anime.js** - Powerful animation library
- **Lucide React** - Beautiful icon set
- **Shadcn UI** - Component architecture inspiration
- **Next.js Team** - Amazing React framework
- **Tailwind CSS** - Utility-first CSS framework

## 🔗 Links

- [Live Demo](https://your-demo-url.vercel.app)
- [Anime.js Documentation](https://animejs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Made with ❤️ and lots of ☕**

*Feel free to star ⭐ this repository if you find it helpful!*