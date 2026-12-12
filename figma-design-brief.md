# InfraMind Technologies — Website Redesign Brief

> Paste this into Figma AI. It describes the current site: brand, sitemap, every page's sections, all real copy, and components. Redesign it as a modern, premium B2B enterprise-tech website. Keep all content and page structure; improve visual design, hierarchy, and layout.

---

## 1. Company

- **Name:** InfraMind Technologies
- **Tagline:** "Intelligent Solutions. Stronger Infrastructure."
- **What they do:** Egypt-based technology distributor and integrator delivering enterprise **IT observability, network performance, and application security** solutions across the **Middle East**. Represents global vendors; serves banks, telcos, government, and enterprises.
- **Location:** Office 3-6, 7 Makram Ebeid Street, 6th Floor, Nasr City, Cairo, Egypt
- **Website:** www.inframindtech.net
- **Social:** LinkedIn only
- **Audience:** CIOs, IT/network managers, security leads, procurement at large regional organizations; channel/reseller partners.
- **Tone:** Trustworthy, technical, corporate, confident, regional expertise.

## 2. Visual identity (current)

| Token | Value | Use |
|---|---|---|
| Primary | `#051F3D` | Deep navy: header, hero, footer, headings |
| Primary light | `#0A2E5C` | Navy hover/surfaces |
| Secondary | `#0077CC` | Blue: links, accents |
| Accent | `#28A745` | Green: CTAs, highlights |
| Accent light | `#4DB848` | Green hover |
| Gradient | `135deg, #0077CC → #28A745` | Brand gradient (blue to green) |
| Background | `#FFFFFF` | |
| Surface | `#F5F7FA` | Alternating section bg, cards |
| Text | `#1A1A2E` | |
| Text muted | `#6B7280` | |
| Border | `#E5E7EB` | |
| Error / Success | `#DC2626` / `#16A34A` | Form states |

- **Font:** Inter (headings and body), base 16px, line-height 1.6
- **Radius:** 4 / 8 / 16 px, pill buttons 9999px
- **Spacing scale:** 4, 8, 16, 24, 32, 48 px
- **Logo:** Icon mark + full wordmark (navy/blue/green). Full logo in header, mark in footer.
- **Icons:** Currently emojis. **Replace with a consistent line-icon set** (e.g., network, monitor, server, shield, lock).
- **Themes:** Light and dark mode both supported. Design both.

## 3. Hard requirements

- **Bilingual: English + Arabic.** Arabic is **RTL**: every layout must mirror cleanly. Show a language switcher (EN / ع) in the header.
- **Responsive:** Desktop (1440), tablet (768), mobile (375) with a hamburger menu.
- **Accessible:** WCAG AA contrast, visible focus states.
- **Component-based:** Pages are built from reusable blocks (listed in section 6). Design them as a component library.

## 4. Sitemap and navigation

**Header:** Logo · About · **What We Do ▾** (Solutions, Industries, Brands, Services) · Language switcher · **[Contact Us]** button

```
/                 Home
/about            About
/solutions        Solutions (list)
/solutions/:slug  Solution detail (5 pages)
/industries       Industries
/brands           Technology Brands (list)
/brands/:slug     Brand detail (3 pages)
/services         Services
/contact          Contact (/partner redirects here)
```

**Footer (4 columns, navy):** Logo mark + tagline · Navigation links · Contact Us (email, phone, address) · Follow Us (LinkedIn) · bottom bar "© 2026 InfraMind Technologies. All rights reserved."

## 5. Pages and copy

### Home
1. **Hero (full, navy, with brand gradient accent)**
   - Eyebrow: *Enterprise IT Solutions*
   - H1: **Enterprise IT observability and security, delivered for the Middle East.**
   - Sub: InfraMind Technologies partners with leading global vendors to deliver network performance, digital experience, and application security solutions across the region.
   - Buttons: **Talk to Us** (primary → Contact) · **Explore Solutions** (secondary → Solutions)
2. **Why InfraMind** (3 feature cards, centered)
   - Eyebrow: *Why InfraMind* · H2: Your trusted technology partner in the Middle East
   - Sub: We combine regional expertise with world-class solutions to help enterprises build resilient, secure infrastructure.
   - **Regional Expertise:** Deep understanding of Middle East market requirements, regulations, and enterprise needs.
   - **Vendor-Certified Specialists:** Our team holds certifications from leading technology vendors, ensuring expert implementation and support.
   - **End-to-End Engagement:** From consultation and design to deployment, managed services, and ongoing support.
3. **Our Solutions** (alt background, 5 cards with "Learn More", plus "View All" button)
   - Sub: Comprehensive IT observability and security solutions for modern enterprises.
4. **Industries We Serve** (4 cards)
   - Sub: Tailored solutions for the most demanding sectors in the region.
5. **Technology Brands** (alt background, 3 cards with "Learn More")
   - Sub: We represent and distribute leading global technology brands.
6. **CTA banner**
   - H2: Ready to strengthen your infrastructure?
   - Sub: Let's discuss how InfraMind can help your organization achieve its technology goals.
   - Button: **Get in Touch**

### Solutions (5)
Hero: **Our Solutions**: End-to-end IT observability and security solutions designed for enterprise environments. Then a grid of cards:

| Solution | Description |
|---|---|
| Network & Application Performance | Monitor, analyze, and optimize network and application performance across your entire infrastructure with real-time visibility and intelligent analytics. |
| Digital Experience Monitoring | Ensure exceptional user experiences by monitoring application performance, availability, and user journeys across all digital channels. |
| Datacentre Solutions | Comprehensive datacentre monitoring and management solutions for hybrid and multi-cloud environments. |
| Network & Service Assurance | Proactive network assurance and SLA governance to ensure service quality and compliance across your operations. |
| Application Security Testing | AI-powered penetration testing and application security assessment to identify vulnerabilities before attackers do. |

**Solution detail page (template):** Compact hero (title + description) → icon + description → buttons **Request a Demo** (primary) and **Contact Our Team** (outline). *This page is currently thin. Propose a richer template: key capabilities, benefits, related brand, related industries, CTA.*

### Industries (4)
Hero: **Industries We Serve**: Specialized solutions tailored to the unique requirements of key sectors across the Middle East.

| Industry | Description |
|---|---|
| Banking & Financial Services | Mission-critical monitoring and security solutions for banks, insurance companies, and financial institutions with stringent compliance requirements. |
| Telecommunications | Network performance and service assurance solutions for telecom operators managing complex, high-volume infrastructure. |
| Government & Public Sector | Secure, compliant IT observability solutions for government agencies and public sector organizations. |
| Enterprise | Scalable IT infrastructure solutions for large enterprises across retail, manufacturing, healthcare, and more. |

### Technology Brands (3)
Hero: **Technology Brands**: We partner with leading global vendors to bring the best technology solutions to the Middle East.

| Brand | Description |
|---|---|
| Cloudmon | Comprehensive IT observability platform providing real-time monitoring, analytics, and alerting for network and application infrastructure. |
| Cloudmon Assurance | SLA governance and service assurance platform ensuring compliance, quality of service, and proactive issue resolution. |
| Infiltra | AI-powered penetration testing platform that automates security assessments and identifies vulnerabilities across your application portfolio. |

**Brand detail page (template):** Compact hero → logo + description → CTA "Learn More About This Brand". *Also thin. Propose a richer template.*

### Services (6)
Hero: **Our Services**: Comprehensive professional and managed services to support your technology investments.

| Service | Description |
|---|---|
| Distribution | Authorized distribution of leading technology brands across the Middle East region. |
| Consultation | Expert technology consulting to assess needs, design solutions, and plan implementations. |
| Professional Services | Skilled implementation, integration, and deployment services delivered by certified specialists. |
| Managed Services | Ongoing monitoring, maintenance, and support to ensure optimal performance of your IT infrastructure. |
| Channel Services | Partner enablement, training, and support programs for reseller and channel partners. |
| Project Management | End-to-end project management ensuring on-time, on-budget delivery of technology initiatives. |

### About
1. Compact hero: **About InfraMind Technologies**: Egypt-based technology company serving enterprise and financial clients across the Middle East.
2. **Our Story**
   - InfraMind Technologies was founded with a vision to bridge the gap between global technology innovation and regional enterprise needs. Based in Cairo, Egypt, we serve clients across the Middle East with a focus on IT observability, network performance, and application security.
   - Our team combines deep technical expertise with an understanding of the unique challenges facing enterprises in the region, from regulatory compliance to infrastructure resilience in demanding environments.
3. **Leadership** (alt bg): Experienced professionals driving innovation across the region.
   - Profile card: avatar (initials "KH" placeholder) · **Khaled Hawas** · *Founder & Managing Director* · Khaled Hawas founded InfraMind Technologies with a mission to deliver enterprise-grade IT solutions to the Middle East. With extensive experience in technology distribution and professional services, he leads the company's strategic direction and client relationships.
4. **Our Values** (3 cards)
   - **Excellence:** We deliver the highest standards in every engagement, from consultation to implementation.
   - **Partnership:** We build lasting relationships with clients, vendors, and channel partners.
   - **Innovation:** We continuously adopt and deliver cutting-edge technologies that drive business outcomes.

### Contact
- Compact hero: **Contact Us**: Get in touch with our team to discuss your technology needs.
- **Get in Touch** info panel: Email · Phone · Office (address above)
- **Send Us a Message** form:
  - Full Name* (Your full name)
  - Email Address* (your@email.com)
  - Phone Number (+971 XX XXX XXXX)
  - Company (Your company name)
  - Subject (How can we help?)
  - Message* (Tell us about your requirements...)
  - Button **Send Message**
  - States: success "Thank you! Your message has been sent successfully." / error "Something went wrong. Please try again later." / inline field errors
- **Optional "Partner With Us" section** (copy exists, not yet on any page):
  - Hero: Partner With Us: Join our partner ecosystem and grow your business with leading technology solutions.
  - Benefits: **Leading Technology Portfolio** (Access to world-class observability and security solutions from top global vendors.) · **Dedicated Partner Support** (Technical pre-sales support, training, and marketing resources to help you succeed.) · **Regional Growth Opportunity** (Tap into the rapidly growing Middle East enterprise technology market.)
  - Form: Become a Partner: Fill out the form below and our partnerships team will be in touch.

## 6. Components to design

- **Navbar:** Desktop with dropdown, mobile drawer, sticky/scrolled state, active link state
- **Hero:** Full (home) and compact (inner pages) variants; eyebrow, title, subtitle, up to 2 CTAs
- **Section wrapper:** Eyebrow, title, subtitle; centered or left-aligned; default or alternate background
- **Card:** Icon, title, description, optional "Learn More" link; hover state; 3- and 4-column grids
- **Button:** Primary, secondary, outline; sm/md/lg; hover/focus/disabled
- **CTA banner**
- **Leadership/profile card**
- **Contact form:** Inputs, textarea, validation, success/error alerts
- **Language switcher:** EN / AR
- **Carousel and modal:** Exist in the library (e.g., for brand logos or testimonials)
- **Footer**

## 7. Redesign goals and suggestions

- More premium, modern enterprise-tech feel (think network/data visuals, subtle grid or node patterns, glass or depth effects on navy).
- Use the blue→green gradient as a signature accent, sparingly.
- Replace emojis with a cohesive custom icon set.
- Add trust elements: vendor/partner logo strip, stats (e.g., years, clients, countries; placeholders), client sector badges.
- Enrich the solution and brand detail templates (capabilities, benefits, use cases, related items, demo CTA).
- Strong visual distinction between the Solutions, Industries, Brands and Services grids, so they don't all look like identical cards.
- Deliver light and dark mode, and LTR and RTL versions of the Home page at minimum.
