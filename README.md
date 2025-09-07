# al facilitate - Professional Master of Ceremony Services

A modern, interactive, and visually captivating website for al facilitate, a professional Master of Ceremony specializing in weddings, corporate events, and special occasions.

![Website Preview](/placeholders/placeholder-1200x630.svg)

## ✨ Features

- **Interactive 3D Elements**: Neural network visualization using Three.js
- **Smooth Animations**: Page transitions and micro-interactions using Framer Motion
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Responsive Design**: Optimized for all device sizes
- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS
- **SEO Optimized**: Meta tags and structured data
- **Interactive Sections**:
  - Hero section with 3D background
  - About section with timeline
  - Services section with animated meters
  - Events gallery with filtering
  - Experience timeline
  - Testimonials carousel
  - Event booking form with validation

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **3D Rendering**: [Three.js](https://threejs.org/) with [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Form Handling**: React Hook Form
- **Deployment**: [Vercel](https://vercel.com/)

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/alfacilitate/website.git
   cd website
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up environment variables:
   - Create a `.env.local` file in the root directory
   - Add the following variables:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_emailjs_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
   ```
   - Replace the placeholder values with your actual EmailJS credentials
   - These variables are required for the event booking form functionality

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📝 Project Structure

```
website/
├── app/                  # Next.js App Router
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/           # React components
│   ├── header.tsx        # Navigation header
│   ├── footer.tsx        # Footer component
│   ├── theme-provider.tsx # Theme context provider
│   ├── theme-toggle.tsx  # Theme toggle button
│   ├── three-scene.tsx   # 3D visualization
│   ├── page-transition.tsx # Page transition wrapper
│   └── sections/         # Page sections
│       ├── hero-section.tsx
│       ├── about-section.tsx
│       ├── skills-section.tsx
│       ├── projects-section.tsx
│       ├── experience-section.tsx
│       ├── testimonials-section.tsx
│       └── contact-section.tsx
├── public/               # Static assets
├── styles/               # Global styles
├── tailwind.config.js    # Tailwind configuration
└── next.config.js        # Next.js configuration
```

## 🎨 Customization

### Changing Colors

Edit the `tailwind.config.js` file to update the color scheme:

```js
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ },
      secondary: { /* your colors */ },
      // ...
    }
  }
}
```

### Adding Events

Update the events data in `components/sections/projects-section.tsx`:

```tsx
const events = [
  {
    title: "Event Name",
    description: "Event description",
    image: "/path/to/image.jpg",
    tags: ["Wedding", "Corporate"],
    gallery: "#gallery",
    testimonial: "testimonial1"
  },
  // Add more events...
]
```

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Mobile devices
- Tablets
- Laptops/Desktops
- Large screens

## 🚀 Deployment

### Deploying with Docker

1. Build the Docker image with environment variables:
   ```bash
   docker build \
     --build-arg NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id \
     --build-arg NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id \
     --build-arg NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key \
     -t alfacilitate-website .
   ```

2. Alternatively, you can build without build args and provide environment variables at runtime:
   ```bash
   docker build -t alfacilitate-website .
   ```

3. Run the Docker container (with or without runtime environment variables):
   ```bash
   # Without runtime environment variables (using build args)
   docker run -p 3000:3000 alfacilitate-website

   # With runtime environment variables
   docker run -p 3000:3000 \
     -e NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id \
     -e NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id \
     -e NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key \
     godfrey-portfolio
   ```

4. Access the application at [http://localhost:3000](http://localhost:3000)

### Deploying to Vercel

1. Push your code to a GitHub repository
2. Import your project to Vercel
3. Add environment variables in the Vercel project settings:
   - Go to your project settings in the Vercel dashboard
   - Navigate to the "Environment Variables" section
   - Add the following variables:
     - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
     - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
     - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
4. Vercel will automatically detect Next.js and deploy your site

### Deploying to Netlify

1. Push your code to a GitHub repository
2. Import your project to Netlify
3. Configure the build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Add environment variables in the Netlify project settings:
   - Go to your project settings in the Netlify dashboard
   - Navigate to "Build & deploy" > "Environment variables"
   - Add the following variables:
     - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
     - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
     - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Three.js](https://threejs.org/) - 3D library
- [React Icons](https://react-icons.github.io/react-icons/) - Icon library

---

Designed and developed for al facilitate
