# Aetheris - Edge Intelligence Platform

> Intelligence at the edge of thought. Zero latency. Total privacy. Infinite scale.

Aetheris is a cutting-edge platform that shards and deploys large language models across distributed edge nodes, delivering unprecedented performance with sub-millisecond inference latency and enterprise-grade privacy.

## 🚀 Key Features

- **<1ms Inference Latency** - Ultra-low latency AI responses
- **175B+ Parameter Support** - Deploy massive language models at scale  
- **99.99% Uptime SLA** - Enterprise-grade reliability
- **Distributed Edge Architecture** - Global deployment across edge nodes
- **Zero-Trust Privacy** - Complete data sovereignty and privacy protection
- **Infinite Scalability** - Auto-scaling infrastructure that grows with demand

## 🛠️ Tech Stack

This project is built with modern web technologies:

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite for lightning-fast development
- **UI Components**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion for smooth interactions
- **State Management**: TanStack Query for server state
- **Routing**: React Router DOM
- **Testing**: Vitest + Testing Library + Playwright
- **Code Quality**: ESLint + TypeScript strict mode

## 📦 Installation

### Prerequisites

- Node.js 18+ (recommended: use [nvm](https://github.com/nvm-sh/nvm))
- npm, yarn, or pnpm

### Quick Start

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd insight-builder

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 🧞 Available Scripts

```bash
# Development
npm run dev          # Start development server with HMR
npm run build        # Build for production
npm run build:dev    # Build for development environment
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint
npm run test         # Run unit tests
npm run test:watch   # Run tests in watch mode

# E2E Testing
npx playwright test  # Run Playwright tests
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── HeroSection.tsx # Landing page hero
│   ├── NavBar.tsx      # Navigation component
│   └── ...             # Other page sections
├── pages/              # Route components
│   ├── Index.tsx       # Main landing page
│   └── NotFound.tsx    # 404 page
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── test/               # Test setup and utilities
```

## 🎨 Design System

The project uses a custom design system built on Tailwind CSS with:

- **Typography**: Custom font classes (`font-display`, `font-mono-data`)
- **Colors**: Semantic color tokens with CSS variables
- **Components**: Consistent spacing, shadows, and animations
- **Responsive**: Mobile-first responsive design
- **Accessibility**: WCAG compliant color contrasts and focus states

## 🚀 Deployment

### Production Build

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Deployment Options

- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the `dist/` folder or connect via Git
- **AWS S3 + CloudFront**: Upload build files to S3 bucket
- **Docker**: Use the included Dockerfile for containerized deployment

## 🧪 Testing

### Unit Tests
```bash
npm run test        # Run all tests
npm run test:watch  # Watch mode for development
```

### E2E Tests
```bash
npx playwright test              # Run all E2E tests
npx playwright test --ui         # Run with UI mode
npx playwright test --debug      # Debug mode
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style and conventions
- Write tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- 📧 Email: support@aetheris.ai
- 💬 Discord: [Join our community](https://discord.gg/aetheris)
- 📖 Documentation: [docs.aetheris.ai](https://docs.aetheris.ai)

---

Built with ❤️ by the Aetheris team
