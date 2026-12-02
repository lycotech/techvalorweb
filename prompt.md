Here's a prompt you can paste into Claude, v0, Lovable, Bolt, or any AI builder.

---

**Prompt:**

Design and build a single-page, multi-section marketing website for **Techvalor Ent**, a software company based in Lagos, Nigeria. The site should feel like it was built by engineers: futuristic, elegant, and alive with motion, while staying fast and easy to read.

**About the company**
Techvalor Ent builds custom software and digital infrastructure for businesses. We offer:
- **Fintech and payments:** GetPayBridge
- **Business software:** ERP systems, POS systems, and hospitality PMS/POS (StayView)
- **Mobile and web applications:** custom builds, including on-demand apps such as taxi and delivery platforms
- **Network and IT infrastructure:** MikroTik, Starlink, hotspot and billing systems, and server administration

**Brand and visual direction**
- Dark-mode-first, deep navy/near-black background (#0A0E1A), with electric accents (cyan #22D3EE and violet #8B5CF6, plus a small touch of emerald for "success" states).
- Elegant and minimal rather than cluttered. Use generous whitespace, glassmorphism cards with subtle borders, soft glows, and fine grid or dot-matrix backgrounds.
- Typography: Space Grotesk or Sora for headings, Inter for body, JetBrains Mono for code and tech labels.
- Tone: confident, precise, and modern. Short, punchy copy.

**Sections**
1. **Hero:** A bold headline such as *"We engineer software that moves business forward."* Include an animated background (particle network, flowing gradient mesh, or a 3D wireframe globe with nodes connecting Lagos to the world). Add a typed or terminal-style effect and two CTAs: "Start a Project" and "See Our Work".
2. **Services:** Interactive cards that tilt in 3D on hover, glow along the cursor, and reveal details on hover. Use animated icons.
3. **Products:** Showcase GetPayBridge, ERP, POS, and StayView. Use browser and phone mockups with live-looking UI, a tabbed switcher, and animated dashboard previews that count up and chart in.
4. **Tech stack:** An infinite marquee or orbiting ring of technology logos, which pause on hover.
5. **How we work:** A scroll-driven timeline (Discover → Design → Build → Deploy → Support) where the line draws as the user scrolls.
6. **Infrastructure and network:** A live-feeling network topology diagram with animated data packets flowing between nodes.
7. **Stats:** Animated counters (projects delivered, uptime, clients, years of experience). Use placeholder numbers I can edit.
8. **Code showcase:** A mock code window with syntax highlighting and a typing animation, for example a payment API call.
9. **Testimonials:** A smooth, draggable carousel.
10. **Contact:** A glass-style form with floating labels, validation animations, and a WhatsApp quick-chat button. Include a Lagos location.
11. **Footer:** Links, socials, and a "System status: all systems operational" pulse indicator.

**Interactions and effects**
- Custom cursor with a glow trail, and magnetic buttons.
- Scroll-triggered reveal animations, parallax layers, and smooth scrolling (Lenis).
- Sticky navbar that blurs on scroll and shows a scroll-progress bar.
- Hover micro-interactions on every clickable element.
- Page-load intro animation (a logo "boot sequence").
- Optional Konami-code or terminal easter egg (type `help` to open a command palette).
- Respect `prefers-reduced-motion`.

**Technical requirements**
- Next.js + Tailwind CSS, with Framer Motion and GSAP ScrollTrigger. Use Three.js or React Three Fiber for the hero (or tsParticles as a lighter option).
- Fully responsive (mobile-first), accessible (WCAG AA contrast, keyboard navigation, semantic HTML), and fast (Lighthouse 90+, lazy-loaded media).
- SEO basics: meta tags, Open Graph, and JSON-LD for Organization.
- Clean, componentized code with a single config file for colors, copy, and content.

**Deliverable:** A complete, working codebase with placeholder content I can replace, plus a short README on running and deploying it.

---
