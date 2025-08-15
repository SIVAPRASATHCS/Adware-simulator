# 🔴 Exploit - Advanced Adware Simulation Platform

An interactive educational platform designed to help users understand adware behavior, detection techniques, and prevention strategies through hands-on simulation experiences.

![Next.js](https://img.shields.io/badge/Next.js-15.2.4-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.17-38B2AC?logo=tailwind-css)

## 🎯 Purpose

This application serves as a **safe learning environment** for cybersecurity education, allowing users to:
- Experience realistic adware simulations without actual security risks
- Learn to identify different types of malicious software patterns
- Understand modern tracking and privacy invasion techniques
- Develop skills in threat detection and prevention

## ✨ Features

### 🔬 Simulation Modules
- **Pop-up Advertisement Simulator** - Experience and learn to identify intrusive pop-up ads
- **Browser Hijacking Simulator** - Understand how adware modifies browser settings
- **Malicious Redirect Simulator** - Learn about complex redirect chains and suspicious behaviors
- **Advanced Tracking Demonstration** - Explore sophisticated user tracking methods

### 📚 Educational Resources
- **Identification Training** - Learn to recognize various adware patterns
- **Prevention Strategies** - Master proactive security techniques
- **Assessment Tools** - Test your knowledge and skills
- **Removal Techniques** - Learn proper adware removal procedures

### 🎨 User Experience
- Modern, responsive dark-themed interface
- Interactive simulations with real-time feedback
- Educational overlays and explanations
- Progress tracking and skill assessment

## 🛠️ Technology Stack

- **Frontend Framework**: Next.js 15.2.4 with React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4.17
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Package Manager**: pnpm

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or higher
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Updated_Adware/Adware-simulator
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
pnpm dev      # Start development server
pnpm build    # Build for production
pnpm start    # Start production server
pnpm lint     # Run ESLint
```

## 📁 Project Structure

```
Adware-simulator/
├── app/                          # Next.js App Router
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── simulator/               # Simulation modules
│   │   ├── page.tsx            # Simulator landing page
│   │   ├── popup-ads/          # Pop-up ads simulation
│   │   ├── browser-hijack/     # Browser hijacking simulation
│   │   ├── redirects/          # Redirect attacks simulation
│   │   └── tracking/           # Tracking demonstration
│   └── education/              # Educational content
│       ├── page.tsx            # Education landing page
│       ├── identification/     # Identification training
│       ├── prevention/         # Prevention strategies
│       ├── assessment/         # Knowledge assessment
│       └── removal/            # Removal techniques
├── components/                  # Reusable components
│   ├── ui/                     # Base UI components
│   ├── navigation-header.tsx   # Main navigation
│   ├── simulation-card.tsx     # Simulation cards
│   ├── status-indicator.tsx    # Status indicators
│   └── exploit-logo.tsx        # Logo component
├── lib/                        # Utility functions
├── hooks/                      # Custom React hooks
├── public/                     # Static assets
└── styles/                     # Additional styles
```

## 🎮 How to Use

### 1. Start with the Home Page
- Overview of all available modules
- Safety disclaimer and educational purpose
- Quick access to simulations and education

### 2. Explore Simulations
- Navigate to `/simulator` for the simulation center
- Choose from 4 different simulation types
- Each simulation includes:
  - Interactive demonstrations
  - Educational overlays
  - Real-time explanations
  - Safe, contained environments

### 3. Educational Content
- Visit `/education` for learning resources
- Complete identification training
- Learn prevention strategies
- Take assessments to test knowledge

## 🔒 Safety & Security

⚠️ **Important Notice**: This application is designed for **educational purposes only**. All simulations are:
- Completely contained within the application
- Safe and pose no real security threats
- Designed to teach, not harm
- Non-functional outside the learning environment

## 🎨 UI/UX Features

- **Dark Theme**: Consistent dark gradient background across all pages
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Accessibility**: Built with semantic HTML and ARIA labels
- **Modern Components**: Using Radix UI primitives for consistent behavior
- **Smooth Animations**: Tailwind CSS animations for enhanced user experience

## 🧪 Development

### Code Quality
- TypeScript for type safety
- ESLint for code linting
- Consistent code formatting
- Component-based architecture

### Performance
- Next.js optimizations
- Server-side rendering
- Optimized bundle sizes
- Efficient component rendering

## 📦 Dependencies

### Core Dependencies
- `next`: 15.2.4 - React framework
- `react`: 19 - UI library
- `typescript`: 5 - Type safety
- `tailwindcss`: 3.4.17 - Styling

### UI Components
- `@radix-ui/*`: Accessible UI primitives
- `lucide-react`: Icon library
- `class-variance-authority`: Component variants
- `tailwind-merge`: Tailwind class merging

### Utilities
- `clsx`: Conditional class names
- `date-fns`: Date utilities
- `zod`: Schema validation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is intended for educational purposes. Please use responsibly and in accordance with applicable laws and regulations.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the console for error messages
2. Ensure all dependencies are properly installed
3. Verify Node.js version compatibility
4. Review the project structure and file paths

## 🔄 Updates

Current Version: 1.0.0
- ✅ Fixed 404 errors in simulation routes
- ✅ Unified dark theme across all pages
- ✅ Complete simulation and education modules
- ✅ Responsive design implementation
- ✅ Comprehensive documentation

---

**⚠️ Educational Use Only**: This simulator is created solely for cybersecurity education and awareness. Use it responsibly to learn about threats and protection strategies.