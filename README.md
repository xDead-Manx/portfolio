# Portfolio Frontend

A modern, responsive portfolio website built with Next.js and React, showcasing my projects, blog posts, and skills.

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Content:** MDX for blog posts and project documentation
- **Icons:** Lucide React

## Project Structure

```
portfolio/
├── app/                    # Next.js app router pages
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable React components
│   ├── cards/            # Card components
│   ├── layout/           # Layout components (Navbar, Footer, etc.)
│   ├── sections/         # Page sections
│   └── ui/               # UI components (Button, Avatar, etc.)
├── content/               # MDX content files
│   ├── blog/             # Blog posts
│   └── projects/         # Project documentation
├── data/                  # Static data files
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions and configurations
├── public/                # Static assets
└── styles/                # Additional CSS files
```

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/xDead-Manx/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000) in your browser.**

## Features

- **Responsive Design:** Optimized for all device sizes
- **Dark/Light Mode:** Theme toggle functionality
- **Blog System:** MDX-powered blog with syntax highlighting
- **Project Showcase:** Interactive project cards with details
- **Skills Section:** Visual representation of technical skills
- **Contact Form:** Functional contact form with validation

## Customization

The portfolio is highly customizable. Key areas to modify:

- **Personal Information:** Update `data/skills.json` and content in `content/`
- **Styling:** Modify Tailwind classes in components or update `tailwind.config.ts`
- **Layout:** Adjust components in `components/layout/`
- **Content:** Add new blog posts or projects in `content/`

## License

This project is part of my personal portfolio and is available under the MIT License.
