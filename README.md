# Selvaganapathy K — Premium Full-Stack Developer Portfolio

A complete Next.js App Router portfolio built around your uploaded resume and portrait. The hero uses a cinematic 3D abstract object; your portrait is reserved for the About section.

## Included

- Next.js 15 App Router, React 19 and TypeScript
- Responsive dark/light theme with persisted preference
- Cinematic preloader, animated hero typography and lazy-loaded React Three Fiber scene
- Portrait-led About storytelling section
- GSAP + ScrollTrigger horizontal desktop project gallery; stacked project cards on mobile
- Project case-study routes generated from `lib/data.ts`
- Interactive skill groups and technology marquee
- Animated experience timeline, education and certifications
- Responsive floating navigation, mobile menu and desktop cursor micro-interaction
- Lenis smooth scrolling, disabled when reduced motion is requested
- Contact form with React Hook Form, Zod validation and Resend API route
- SEO metadata, Open Graph/Twitter metadata, sitemap, robots and SVG icon
- Optimized Next Image usage for the About portrait

## Requirements

- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validate before deploying

```bash
npm run typecheck
npm run build
```

## Contact form setup

The contact form UI works immediately, but email delivery requires Resend credentials. Copy `.env.example` to `.env.local` and set:

```env
RESEND_API_KEY=re_...
CONTACT_TO=Selvaganapathy7743@gmail.com
CONTACT_FROM=Selva Portfolio <hello@your-verified-domain.com>
```

Verify the sender domain in Resend. Restart the dev server after editing environment variables. Without valid credentials, the API returns a clear configuration message and does not pretend the email was sent.

## Customize content

Edit `lib/data.ts` to update:

- Profile summary and links
- Skill groups
- Project titles, summaries, technologies and verified live URLs
- Experience, education and certifications

Replace `public/images/me.jpg` with your preferred portrait, keeping the same filename. Your uploaded resume is at `public/selvaganapathy-resume.pdf`; replace it when your CV changes.

## Deploy to Vercel

1. Push the project folder to a GitHub repository.
2. Import that repository into Vercel.
3. Keep the framework preset as Next.js and use the default build settings.
4. Add the Resend environment variables if contact email delivery is required.
5. Deploy, then configure your custom domain and DNS.

## Accuracy notes

- The portfolio reflects the resume's 3.5+ years, 20+ websites, 20+ supported live projects and reported 50% page-load improvement.
- The 50% improvement is presented as a reported overall contribution, not assigned to an individual client project.
- Project summaries are based on the named projects in the resume. Add only currently verified live links and public GitHub repositories; no project-specific metrics or repository URLs have been invented.
- Employment dates follow the resume supplied for this portfolio. Update `lib/data.ts` if your current employment status or dates change.

## Performance and accessibility

The 3D scene is dynamically imported and uses a capped device-pixel ratio. It is omitted when reduced motion is requested. Mobile project cards become a normal vertical list rather than running the pinned horizontal sequence. Buttons and navigation include accessible labels and focus behavior; test the finished deployment with keyboard navigation and Lighthouse.
