# 🌍 React Countries

A modern, full-featured web application built with **React** that provides comprehensive information about countries worldwide. Users can explore country data, filter by region, search by name, and view detailed information including population, currencies, languages, and timezones.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Setup](#environment-setup)
  - [Running the Application](#running-the-application)
- [API Integration](#api-integration)
- [Project Architecture](#project-architecture)
- [Build & Deployment](#build--deployment)
- [Development Scripts](#development-scripts)
- [Contact & Collaboration](#contact--collaboration)

---

## 🎯 Overview

**React Countries** is a sophisticated, responsive web application designed to deliver global country information at your fingertips. The application leverages modern React patterns, state management, and API integration to provide users with seamless exploration of countries, regions, and detailed geopolitical data.

### Key Highlights:
- ⚡ **Lightning-fast performance** using Vite as the build tool
- 🎨 **Beautiful, responsive UI** built with Tailwind CSS
- 🔍 **Advanced filtering & search** capabilities
- 📱 **Mobile-first design** for all device types
- 🌐 **Real-time data** from REST API integration
- 🚀 **Production-ready** code with best practices

---

## 🛠 Tech Stack

### Frontend Framework & Build Tools
- **React 19.2.6** - Modern UI library with hooks and functional components
- **Vite 8.0.12** - Next-generation frontend build tool with lightning-fast HMR (Hot Module Replacement)
- **React Router DOM 7.15.1** - Client-side routing for seamless navigation

### Styling & UI
- **Tailwind CSS 4.3.0** - Utility-first CSS framework for rapid UI development
- **Tailwind Vite Plugin 4.3.0** - Direct Tailwind CSS integration with Vite
- **Lucide React 1.16.0** - Beautiful, customizable SVG icons

### HTTP Client & State Management
- **Axios 1.16.1** - Promise-based HTTP client for API requests with interceptors
- **React Hook Form 7.76.1** - Performant form validation and management

### User Experience
- **React Hot Toast 2.6.0** - Elegant toast notifications for user feedback

### Development & Quality Assurance
- **ESLint 10.3.0** - Code quality and consistency enforcement
- **ESLint Plugin React Hooks** - Hooks best practices validation
- **ESLint Plugin React Refresh** - Fast refresh support in development

---

## ✨ Features

### 1. **Country Exploration**
   - Browse all countries with detailed information cards
   - View flag images, capital cities, regions, and subregions

### 2. **Advanced Search & Filtering**
   - **Search by Country Name** - Real-time search functionality
   - **Filter by Region** - Dynamically filter countries by geographic region
   - **Search by Capital** - Locate countries by their capital cities

### 3. **Sorting Capabilities**
   - Sort countries by **population** (ascending/descending)
   - Dynamic sorting applied across filtered results

### 4. **Pagination**
   - Display 12 countries per page (configurable)
   - Easy navigation between pages
   - Calculated total pages based on results

### 5. **Country Details Page**
   - Comprehensive country information:
     - Official name and common name
     - Geographic details (region, subregion)
     - Population statistics
     - Multiple currencies with symbols
     - Spoken languages
     - Timezones
     - Flag and coat of arms

### 6. **Responsive Design**
   - Mobile-first approach
   - Optimized for all screen sizes
   - Touch-friendly interface

### 7. **Additional Pages**
   - **Home Page** - Landing page with introduction
   - **About Us** - Project information and vision
   - **Contact Page** - Get in touch for collaborations
   - **Error Page** - Graceful error handling with 404 support

---

## 📁 Project Structure

```
react-countries/
├── src/
│   ├── components/
│   │   ├── Layouts/
│   │   │   └── AppLayout.jsx          # Main layout wrapper with Header & Footer
│   │   ├── Header.jsx                 # Navigation header component
│   │   └── Footer.jsx                 # Footer component
│   │
│   ├── Pages/
│   │   ├── Home.jsx                   # Landing page
│   │   ├── Countries.jsx              # Countries listing with filters & search
│   │   ├── CountryDetail.jsx          # Individual country details
│   │   ├── AboutUs.jsx                # About page
│   │   ├── Contact.jsx                # Contact form page
│   │   └── ErrorPage.jsx              # 404 & error handling
│   │
│   ├── api/
│   │   ├── axios.js                   # Axios instance configuration
│   │   └── countries.service.js       # API service for country endpoints
│   │
│   ├── App.jsx                        # Main app component with routing
│   ├── main.jsx                       # React DOM entry point
│   ├── App.css                        # Global application styles
│   └── index.css                      # Base styles and typography
│
├── public/                            # Static assets
├── package.json                       # Project dependencies
├── vite.config.js                     # Vite configuration
├── eslint.config.js                   # ESLint rules configuration
├── tailwind.config.js                 # Tailwind CSS configuration
├── index.html                         # HTML entry point
└── README.md                          # This file
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (v7 or higher) - Comes with Node.js
- **Git** - [Download here](https://git-scm.com/)

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/mkdaraniya/react-countries.git
   cd react-countries
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

   This will install all required packages from `package.json`.

### Environment Setup

1. **Create an Environment File**
   ```bash
   touch .env.local
   ```

2. **Add API Configuration**
   
   Edit `.env.local` and add:
   ```env
   VITE_COUNTRIES_API_URL=https://restcountries.com/v3.1
   ```

   > **Note:** This uses the free [REST Countries API](https://restcountries.com/) which requires no authentication.

### Running the Application

#### Development Server

Start the development server with hot module replacement:
```bash
npm run dev
```

The application will be available at **http://localhost:5173**

#### Build for Production

Create an optimized production build:
```bash
npm run build
```

Output will be generated in the `dist/` directory.

#### Preview Production Build

Test the production build locally:
```bash
npm run preview
```

#### Code Quality

Run ESLint to check code quality:
```bash
npm run lint
```

---

## 🌐 API Integration

### Service Architecture

The application uses a **service-based API architecture** with centralized API configuration:

#### Axios Configuration (`src/api/axios.js`)
```javascript
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_COUNTRIES_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
```

**Benefits:**
- Centralized API configuration
- Consistent headers across requests
- Easy to add interceptors for authentication, logging, etc.
- Environment-based URL management

#### API Service (`src/api/countries.service.js`)

**getCountries()**
- Fetches all countries with optimized fields
- Returns: Array of country objects
- Fields: name, capital, region, subregion, population, flags, timezones, currencies, languages

**getCountry(name)**
- Fetches detailed information for a specific country
- Parameter: Country name (string)
- Returns: Detailed country object with all available data

### API Response Structure

Each country object contains:
```javascript
{
  name: {
    common: "France",
    official: "French Republic"
  },
  capital: ["Paris"],
  region: "Europe",
  subregion: "Western Europe",
  population: 67750000,
  flags: {
    svg: "https://...",
    png: "https://..."
  },
  timezones: ["UTC+01:00", "UTC+02:00"],
  currencies: {
    EUR: { name: "Euro", symbol: "€" }
  },
  languages: {
    fra: "French"
  }
}
```

---

## 🏗 Project Architecture

### Component Hierarchy

```
App (Router Setup)
└── AppLayout (Main Layout)
    ├── Header (Navigation)
    ├── Outlet (Dynamic Pages)
    │   ├── Home
    │   ├── Countries (with Filters & Search)
    │   ├── CountryDetail
    │   ├── AboutUs
    │   ├── Contact
    │   └── ErrorPage
    └── Footer
```

### Routing Configuration

The application uses React Router DOM v7 with the following routes:

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page |
| `/about` | AboutUs | About the project |
| `/contact` | Contact | Contact form |
| `/countries` | Countries | Browse all countries |
| `/countries/:region` | Countries | Browse by region |
| `/country/:name` | CountryDetail | View country details |
| `*` | ErrorPage | 404 Not Found |

### State Management

The application uses **React Hooks** for state management:
- `useState()` - Local component state
- `useEffect()` - Side effects (API calls, subscriptions)
- `useParams()` - Route parameters
- `useSearchParams()` - URL query parameters

### Form Handling

**React Hook Form** is used for contact form validation:
- Minimal re-renders
- Built-in validation
- Easy error handling
- Better performance

---

## 🔨 Build & Deployment

### Production Build

```bash
npm run build
```

This generates:
- Minified and optimized JavaScript bundles
- CSS extraction and minification
- Asset optimization
- Source maps for debugging

### Deployment Options

#### Option 1: Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

#### Option 2: Netlify
```bash
npm i -g netlify-cli
netlify deploy
```

#### Option 3: GitHub Pages
Configure `vite.config.js`:
```javascript
export default defineConfig({
  base: '/react-countries/',
  // ... other config
});
```

#### Option 4: Traditional Server
- Build the project: `npm run build`
- Upload `dist/` folder to your server
- Configure server to serve `index.html` for all routes

---

## 📜 Development Scripts

```bash
# Start development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint for code quality
npm run lint

# Fix ESLint issues automatically
npm run lint -- --fix
```

---

## 🌟 Key Development Practices

### 1. **Performance Optimization**
   - Vite's code splitting for faster load times
   - React lazy loading for route-based components
   - Tailwind CSS purging unused styles
   - Image optimization with flag assets

### 2. **Code Quality**
   - ESLint configured with React best practices
   - React Hooks lint rules enabled
   - Consistent code formatting

### 3. **State Management**
   - Functional components with hooks
   - Proper dependency arrays in useEffect
   - URL-based state (query params, route params)

### 4. **Accessibility**
   - Semantic HTML elements
   - ARIA labels for icons
   - Keyboard navigation support
   - Color contrast compliance

### 5. **Error Handling**
   - Graceful error pages
   - Toast notifications for user feedback
   - API error handling with try-catch
   - Fallback UI for loading states

---

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [React Router v7 Guide](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Axios Documentation](https://axios-http.com)
- [React Hook Form](https://react-hook-form.com)

---

## 📫 Contact & Collaboration

I'm a passionate full-stack developer with expertise in modern React applications, responsive design, and API integration. If you're interested in collaborating on projects, discussing innovative ideas, or need a skilled developer for your team, I'd love to connect!

### 🔗 Get in Touch

- **Portfolio Website:** https://milinddaraniya.com/portfolio
- **GitHub:** https://github.com/mkdaraniya
- **LinkedIn:** https://www.linkedin.com/in/milind-daraniya/
- **Email:** [mkdaraniyia@gmail.com]
- **Website Contact Form:** [/contact](Visit the contact page)

### 💼 What I Offer

✅ Full-stack React development  
✅ RESTful API integration  
✅ Responsive UI/UX design  
✅ Performance optimization  
✅ Code quality & best practices  
✅ Problem-solving & innovation  

### 🎯 Open To

- 🚀 Freelance projects
- 💻 Full-time opportunities
- 🤝 Collaborative partnerships
- 📖 Knowledge sharing
- 🔧 Open-source contributions

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🙏 Acknowledgments

- [REST Countries API](https://restcountries.com/) - For providing free country data
- [React Community](https://react.dev) - For amazing tools and libraries
- [Vite Team](https://vitejs.dev) - For the fantastic build tool

---

## 📊 Project Statistics

- **Components:** 6+ React components
- **Pages:** 6 full-featured pages
- **Lines of Code:** Production-ready codebase
- **Dependencies:** Modern, well-maintained libraries
- **Build Size:** Optimized for fast loading

---

**Happy coding! Feel free to reach out for collaborations and opportunities.** 🚀

---

*Last Updated: May 27, 2026*  
*Version: 1.0.0*
