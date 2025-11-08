# Por Africa Safaris Website

A modern, production-ready Next.js website for Por Africa Safaris - Kenya's premier bilingual safari operator with 15+ years of experience in East African wildlife adventures.

## 🌍 Project Overview

This website showcases Por Africa Safaris' services, destinations, and expertise in creating unforgettable East African safari experiences. Built with modern web technologies and inspired by professional safari industry standards.

### Key Features

- **🌐 Bilingual Support**: Complete English and Spanish localization
- **📱 Responsive Design**: Mobile-first approach with modern UI/UX
- **🎯 SEO Optimized**: Comprehensive meta tags and accessibility features
- **⚡ Performance Focused**: Next.js 15 with Turbopack for fast development
- **🎨 Modern Styling**: Tailwind CSS v4 with custom design system
- **🧩 Component-Driven**: Reusable shadcn/ui components
- **📧 Contact Forms**: Integrated contact and inquiry forms
- **🗺️ Destination Showcase**: Detailed pages for Kenya, Tanzania, Rwanda, Uganda, and Zanzibar

## 🚀 Technology Stack

- **Framework**: Next.js 15.5.3 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Internationalization**: next-intl
- **Icons**: Lucide React
- **Animation**: Framer Motion
- **Development**: Turbopack

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18.0 or later
- Yarn or npm package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd porafrica
   ```

2. **Install dependencies**
   ```bash
   yarn install
   # or
   npm install
   ```

3. **Start development server**
   ```bash
   yarn dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the website

### Build for Production

```bash
yarn build
yarn start
```

## 📁 Project Structure

```
porafrica/
├── app/                          # Next.js App Router
│   ├── [locale]/                # Internationalized routes
│   │   ├── about/               # About page
│   │   ├── contact/             # Contact page
│   │   ├── destinations/        # Destinations pages
│   │   │   └── [slug]/         # Individual destination pages
│   │   ├── services/           # Services page
│   │   ├── layout.tsx          # Locale-specific layout
│   │   └── page.tsx            # Homepage
│   ├── api/                    # API routes
│   ├── globals.css             # Global styles & Tailwind config
│   └── layout.tsx              # Root layout
├── components/                  # Reusable components
│   ├── ui/                     # shadcn/ui components
│   ├── ContactForm.tsx         # Contact form component
│   ├── ContactCard.tsx         # Contact info cards
│   ├── DestinationCard.tsx     # Destination showcase cards
│   ├── Footer.tsx              # Site footer
│   ├── Hero.tsx                # Hero section component
│   ├── Navbar.tsx              # Navigation component
│   ├── ServiceCard.tsx         # Service showcase cards
│   └── TestimonialCard.tsx     # Customer testimonials
├── data/                       # Static data
│   └── content.json            # Website content data
├── docs/                       # Original content documentation
├── i18n/                       # Internationalization
│   ├── messages/               # Translation files
│   │   ├── en.json            # English translations
│   │   └── es.json            # Spanish translations
│   └── request.ts             # i18n configuration
├── lib/                        # Utility functions
├── public/                     # Static assets
│   └── images/                # Website images
└── middleware.ts               # Next.js middleware for i18n
```

## 🌐 Routes and Pages

### Main Pages
- `/[locale]` - Homepage with hero, about preview, services, destinations, testimonials
- `/[locale]/about` - Complete company information, team, values, and impact
- `/[locale]/destinations` - All destinations listing with filtering
- `/[locale]/destinations/[slug]` - Individual destination detail pages
- `/[locale]/services` - Safari packages and service offerings
- `/[locale]/contact` - Contact forms and company information

### API Routes
- `/api/contact` - Contact form submission handling
- `/api/bookings` - Booking inquiry processing (future implementation)

## 🎨 Design System

### Colors
- **Primary**: Amber (#D97706) - Representing African sunsets
- **Secondary**: Gray scales for content and backgrounds
- **Accent**: Green for success states, Red for errors

### Typography
- **System fonts** for optimal performance and readability
- **Responsive sizing** with mobile-first approach

### Components
All UI components follow shadcn/ui patterns with custom styling for the safari theme.

## 🌍 Content Management

### Static Content
Website content is managed through:
- `data/content.json` - Destinations, services, testimonials
- `i18n/messages/` - UI translations and labels
- `docs/about.md` - Source content from original documentation

### Adding New Destinations
1. Add destination data to `data/content.json`
2. Add destination details to `destinationDetails` in `[slug]/page.tsx`
3. Add images to `public/images/destinations/`

### Adding Translations
1. Update `i18n/messages/en.json` for English
2. Update `i18n/messages/es.json` for Spanish
3. Use `useTranslations()` hook in components

## 📧 Contact Form Integration

The contact form is ready for backend integration:
- Form validation with TypeScript
- Success/error state handling
- Mobile-responsive design
- Supports both English and Spanish

### Current Implementation
- Forms submit to `/api/contact` endpoint
- Mock responses for development
- Ready for email service integration (SendGrid, etc.)

## 🔧 Development

### Available Scripts
```bash
yarn dev          # Start development server
yarn build        # Build for production
yarn start        # Start production server
yarn lint         # Run linting (future implementation)
yarn type-check   # Run TypeScript checks (future implementation)
```

## 🌟 Features Implemented

### ✅ Completed Features
- [x] Responsive design with mobile-first approach
- [x] Complete bilingual support (English/Spanish)
- [x] Modern navigation with dropdowns
- [x] Hero sections with call-to-action buttons
- [x] Destination showcase with detailed pages
- [x] Service packages display
- [x] Customer testimonials
- [x] Contact forms with validation
- [x] SEO meta tags and accessibility
- [x] Tailwind CSS v4 implementation
- [x] shadcn/ui component library integration
- [x] Next.js 15 with App Router
- [x] Internationalization with next-intl

### 🚀 Future Enhancements
- [ ] Content Management System (CMS) integration
- [ ] Email service integration for contact forms
- [ ] Online booking system
- [ ] Payment gateway integration
- [ ] Blog/news section
- [ ] Photo gallery with lightbox
- [ ] Customer portal
- [ ] Admin dashboard

## 📞 About Por Africa Safaris

**Por Africa Safaris** is Kenya's premier bilingual safari operator, established in 2008. Led by expert guide Larry "El Rey" Mwanzia, the company specializes in:

- **Destinations**: Kenya, Tanzania, Rwanda, Uganda, Zanzibar
- **Services**: Family adventures, romantic escapes, luxury safaris, group expeditions
- **Expertise**: 15+ years of East African safari experience
- **Certification**: KATO (Kenya Association of Tour Operators) certified
- **Languages**: Professional guidance in English and Spanish

### Contact Information
- **Email**: info@porafricasafaris.com
- **Phone**: +254 722 708 513, +254 412 241 944
- **Location**: Nairobi, Kenya
- **Service Area**: East Africa

## 🤝 Contributing

This is a production website for Por Africa Safaris. For development contributions or maintenance:

1. Follow the existing code structure
2. Maintain TypeScript types
3. Test thoroughly on mobile devices
4. Ensure bilingual support for all new features
5. Follow accessibility best practices

## 📄 License

This project is proprietary software for Por Africa Safaris. All rights reserved.

---

**Built with ❤️ for African wildlife conservation and sustainable tourism**

*Experience the thundering hooves of the Great Migration, the gentle giants of Rwanda's mountains, and the crystal waters of Zanzibar with Kenya's most experienced bilingual guide.*
