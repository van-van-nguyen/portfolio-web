# Van's Portfolio Website

A fun, bright, Google-inspired personal portfolio website built with React and Tailwind CSS. Features a quirky, playful design with clean layouts and whimsical animations.

## Features

- **Google-Inspired Design**: Bright, playful colors with clean white backgrounds
- **Carousel Hero**: Animated text carousel with "Hi, I'm Van" rotating messages
- **Reflective Cards**: Interactive cards answering "What is my philosophy?", "What was my objective?", etc.
- **Internship Stories**: Three detailed internship experiences with Loom video placeholders
- **PM/Technical Projects**: Showcase of product management and development projects
- **Blog Section**: "Stories I Tell" with recent blog posts and articles
- **Playful Animations**: Gentle bounces, wobbly text, and floating elements
- **Fully Responsive**: Optimized for all device sizes

## Tech Stack

- **React 18** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon components

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd PortfolioWeb
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero.jsx`):
   - Update the carousel texts in the `carouselTexts` array
   - Replace "Van" with your actual name
   - Update the avatar initial

2. **Internship Section** (`src/components/Internship.jsx`):
   - Replace the three internship examples with your actual experiences
   - Update company names, roles, and periods
   - Modify the reflective responses for each internship
   - Replace Loom video placeholders with actual video embeds

3. **PM Projects Section** (`src/components/PMProjects.jsx`):
   - Replace the project examples with your actual projects
   - Update project titles, types, and descriptions
   - Modify the reflective responses for each project
   - Replace Loom video placeholders with actual video embeds

4. **Skills Section** (`src/components/Skills.jsx`):
   - Currently a placeholder - add your skills when ready
   - Replace the placeholder content with actual skills

5. **Blog Section** (`src/components/Blog.jsx`):
   - Replace the blog post examples with your actual blog posts
   - Update titles, excerpts, dates, and categories
   - Add real links to your blog posts

6. **Footer** (`src/components/Footer.jsx`):
   - Update email address and location
   - Replace LinkedIn link with your actual profile

### Styling

The design uses Google-inspired colors defined in `tailwind.config.js`:

- **Google Colors**: Blue (#4285F4), Red (#EA4335), Yellow (#FBBC05), Green (#34A853)
- **Soft Backgrounds**: Light blue, yellow, green, and pink variations
- **Typography**: Comic Neue for display text, Inter/Poppins for body text
- **Background**: Clean white with colorful accents

You can customize these colors by modifying the `tailwind.config.js` file.

### Images & Videos

Replace placeholder content with your actual media:

1. **Avatar**: Update the avatar initial in the Hero section
2. **Loom Videos**: Replace video placeholders in Internship and PM Projects sections
3. **Blog Images**: Add featured images to blog posts
4. **Favicon**: Replace the default favicon in `public/favicon.ico`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Netlify

1. Build the project: `npm run build`
2. Upload the `build` folder to Netlify
3. Configure redirects for single-page application

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to `package.json`:
```json
"scripts": {
  "deploy": "gh-pages -d build"
}
```
3. Run: `npm run deploy`

## Performance Optimization

- Images are optimized for web
- Lazy loading implemented for better performance
- Smooth scrolling and animations are hardware-accelerated
- Responsive images and layouts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to submit issues and enhancement requests!

## Contact

Van - van@example.com

Project Link: [https://github.com/van/portfolio-website](https://github.com/van/portfolio-website)
