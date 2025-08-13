# MediLedger HealthOps - Healthcare Platform Landing Page

A modern, responsive landing page for MediLedger HealthOps, a decentralized healthcare operations platform built on Hedera Hashgraph. This project showcases secure patient data management, drug traceability, and health record interoperability.

## 🚀 Features

- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, healthcare-focused design with smooth animations
- **Interactive Navigation**: Smooth scrolling navigation with mobile hamburger menu
- **Hero Section**: Eye-catching hero with background imagery and call-to-action
- **Comprehensive Sections**: Features, About, Benefits, Testimonials, FAQ, and Contact
- **Accessibility**: WCAG compliant with proper ARIA labels and semantic HTML
- **Performance Optimized**: Fast loading with optimized images and animations

## 🛠 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Typography**: Space Grotesk (headings) + DM Sans (body)
- **Icons**: Lucide React
- **Animations**: CSS transitions and Tailwind animations

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18.0 or higher
- npm, yarn, or pnpm package manager

## 🚀 Quick Start

### Step 1: Clone or Download the Project

If you're using v0.app, click the "Download Code" button in the top right corner of the Block view, or clone this repository:

\`\`\`bash
git clone <your-repo-url>
cd mediledger-healthops
\`\`\`

### Step 2: Install Dependencies

\`\`\`bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
\`\`\`

### Step 3: Start Development Server

\`\`\`bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
\`\`\`

### Step 4: Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000) to view the landing page.

## 📁 Project Structure

\`\`\`
mediledger-healthops/
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx           # Root layout with font configuration
│   └── page.tsx             # Main landing page component
├── components/
│   └── ui/                  # shadcn/ui components (auto-generated)
├── public/
│   ├── healthcare-tech-background.png
│   ├── healthcare-digital-technology.png
│   └── healthcare-data-security.png
├── lib/
│   └── utils.ts             # Utility functions
└── README.md
\`\`\`

## 🎨 Design System

### Colors
- **Primary**: Blue (#2563eb) - Trust and reliability
- **Secondary**: Cyan (#0891b2) - Innovation and technology  
- **Accent**: Green (#059669) - Health and growth
- **Neutrals**: Slate grays for text and backgrounds

### Typography
- **Headings**: Space Grotesk (font-serif class)
- **Body Text**: DM Sans (font-sans class)
- **Hierarchy**: text-4xl → text-3xl → text-2xl → text-xl → text-lg

### Components
- **Cards**: Rounded corners (rounded-2xl), subtle shadows
- **Buttons**: Primary (blue), Secondary (outline), hover effects
- **Navigation**: Fixed header with smooth scrolling
- **Animations**: Fade-in, slide-up, hover scale effects

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (sm)
- **Tablet**: 768px - 1024px (md)
- **Desktop**: > 1024px (lg, xl)

## 🔧 Customization Guide

### Updating Content

1. **Hero Section**: Edit the main heading and description in `app/page.tsx`
2. **Features**: Modify the features array with your own content
3. **FAQ**: Update the `faqData` array with relevant questions
4. **Contact Info**: Change contact details in the Contact section

### Styling Changes

1. **Colors**: Update color variables in `app/globals.css`
2. **Fonts**: Change font imports in `app/layout.tsx`
3. **Spacing**: Adjust padding/margins using Tailwind classes
4. **Animations**: Modify transition durations and effects

### Adding New Sections

1. Create a new section in `app/page.tsx`
2. Add navigation link in the header
3. Update the `scrollToSection` function
4. Style with consistent design patterns

## 🖼 Image Management

### Current Images
- `healthcare-tech-background.png`: Hero background
- `healthcare-digital-technology.png`: Hero side image
- `healthcare-data-security.png`: About section image

### Adding New Images
1. Place images in the `public/` directory
2. Reference with `/image-name.ext` in src attributes
3. Add alt text for accessibility
4. Optimize images for web (WebP recommended)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **From v0.app**: Click the "Deploy" button in the top right corner
2. **From GitHub**: 
   \`\`\`bash
   # Push to GitHub first
   git add .
   git commit -m "Initial commit"
   git push origin main
   
   # Then deploy to Vercel
   npx vercel
   \`\`\`

### Deploy to Netlify

\`\`\`bash
# Build the project
npm run build

# Deploy to Netlify
npx netlify deploy --prod --dir=out
\`\`\`

### Deploy to Other Platforms

The project exports as a static site and can be deployed to any static hosting service:

\`\`\`bash
npm run build
\`\`\`

## 🔍 SEO Optimization

The landing page includes:
- **Meta Tags**: Title, description, and Open Graph tags
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Alt Text**: All images have descriptive alt attributes
- **Performance**: Optimized images and minimal JavaScript

## ♿ Accessibility Features

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Screen Readers**: Proper ARIA labels and semantic HTML
- **Color Contrast**: WCAG AA compliant color combinations
- **Focus Indicators**: Visible focus states for all interactive elements

## 🐛 Troubleshooting

### Common Issues

1. **Images not loading**: Ensure images are in the `public/` directory
2. **Fonts not applying**: Check font imports in `layout.tsx`
3. **Styles not updating**: Clear browser cache or restart dev server
4. **Mobile menu not working**: Verify JavaScript is enabled

### Performance Tips

1. **Optimize Images**: Use WebP format and appropriate sizes
2. **Lazy Loading**: Images load automatically with Next.js
3. **Bundle Size**: Remove unused components and dependencies
4. **Caching**: Leverage Vercel's edge caching for production

## 📞 Support

For questions or issues:
1. Check the troubleshooting section above
2. Review Next.js and Tailwind CSS documentation
3. Open an issue in the project repository
4. Contact the development team

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

**Built with ❤️ using v0.app, Next.js, and Tailwind CSS**
# MediLedger_HealthOps
