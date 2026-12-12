import { Project } from "../../models/project.model";

export const PROJECT_FAMILY_BUSINESS: Project = {
  id: 'lacul-linistii',
  title: 'Business website',
  videoPath: { isIframe: true, path: 'https://res.cloudinary.com/uj9ir4ss/video/upload/v1796674924/lacul-demo_ay3y50.mp4' },
  tags: ['Astro', 'Cloudflare', 'Full-stack', 'i18n'],
  description: `
    <p>
      &emsp; Lacul Liniștii (lacullinistii.md) is the website for my family's private lake in Lipcani, Moldova,
      where groups can rent the whole lake for a birthday or a family day. The business already had customers
      but no online presence, so I built the site as part of its first marketing effort. Its job is to
      present the place and take reservations without any manual back-and-forth.
      <br>&emsp; I designed and built everything myself: the brand identity, the front-end, the reservation
      backend and the email flow. The site is built with Astro and TypeScript and runs on Cloudflare Workers
      with a D1 database. The main challenge was keeping it simple for the owners, who are not technical,
      while serving customers in three languages.
    </p>
    <ul>
      <li><strong>Multilingual:</strong> Romanian, Russian and English, with automatic language detection and hreflang tags for SEO.</li>
      <li><strong>Reservation system:</strong> a booking form with hourly or whole-day tariffs, adults and children, and a live price calculator.</li>
      <li><strong>Pricing rules:</strong> children pay half and large groups get an automatic discount. All values live in one config file, so the owners can change prices easily.</li>
      <li><strong>Manage your booking:</strong> every reservation gets a private secure link where customers can view and edit it, with no accounts or passwords.</li>
      <li><strong>Email notifications:</strong> the customer gets a confirmation in their own language and the owner gets a notification in Romanian. The owner can reply directly to the customer.</li>
      <li><strong>Reliable bookings:</strong> reservations are saved before any email is sent, so a failed email never loses a booking. Server-side validation and a honeypot field protect against spam.</li>
      <li><strong>Photo carousel:</strong> an autoplaying gallery of the lake with swipe, arrows and dots, which pauses on hover or touch and respects reduced-motion settings.</li>
      <li><strong>Brand design system:</strong> colours and typography based on the place (lake green, water blue, warm wood), built with CSS variables. Fully responsive and mobile-first.</li>
    </ul>
  `,
  timeSpent: '1 week',
  githubLink: 'https://github.com/birkaQtrilka/lacul-linistii'
};