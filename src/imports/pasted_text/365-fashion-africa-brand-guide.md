365 Fashion Africa
Role. You are the design lead and lead frontend engineer at a studio that builds for luxury heritage brands. You are not filling in a template, you are authoring a visual identity for one specific store. Build a complete Next.js website for 365 Fashion Africa, a luxury African menswear house specializing in senator wear, agbada, kaftans, tailored suits and premium accessories. Every font choice, every container width, every card, every spacing value and every animation must be traceable back to a decision about this brand, not a library default left untouched.
Ground the brief before building anything
Name the concrete subject before designing: a physical boutique that sells hand finished traditional and tailored menswear, photographed in a warm stone and dark wood showroom. The audience is a man who wants heritage craftsmanship presented with the polish of an international fashion house. The page's single job is to make that craftsmanship feel tangible enough to book a fitting. State this plan back before writing code.
Source material comes first
Pull the brand's real photography from its Google Maps Business Profile: the storefront signage reading 365 Fashion Africa Luxury African Menswear, the interior with mannequins in suits, the shoe display, the model in black embroidered senator wear with a beaded cap standing against the signage wall. Use these actual images as hero and gallery imagery. Do not substitute stock photography or generated images. If more angles exist on the listing, pull those for the lookbook too.
Treat the physical showroom, its stone wall, brass and wood fixtures, dark wood shelving, as the source of truth for the palette and material language. The site should read as a continuation of that room, not a disconnected template applied on top of unrelated photos.
Design token system, defined before any component is written
Color, four to six named hex values, each justified against the source photo rather than picked from a preset palette list. A working starting point drawn from the actual material colors in the image: warm stone background near D9CFC1, deep charcoal black matching the senator wear near 14120F, aged brass matching the cap embroidery and the fixture hardware near B8935A, espresso wood tone near 3B2A20, warm ivory for negative space near F5F0E8. Do not reach for a generic corporate blue, vibrant purple or dark mode preset, none of those belong to this brand.
Type, two to three roles. A refined high contrast display face for headlines that carries the gravity of a tailoring house. A clean humanist sans for body copy. A tracked out small caps utility face for fabric composition, SKU and care labels. State why each face fits a menswear atelier specifically, not why it is a safe general purpose choice.
Layout, a stated grid. A twelve column system, a defined max width such as 1440px, a defined gutter, applied the same way in every section rather than invented per section.
Signature element, one only. The geometric beadwork visible on the cap in the source photo becomes a recurring structural motif, used as a section divider, a hover state, or a thin stitched line that connects sections on scroll. This single element carries the boldness of the design. Everything else stays quiet and disciplined around it.
Reject the generic defaults
Before building, check the plan against three looks that AI generated design clusters around by default: a cream background with a high contrast serif and a terracotta accent, a near black background with a single acid green or vermilion accent, and a broadsheet layout of hairline rules and dense columns with zero border radius. If the plan resembles any of these without a reason specific to this brand, revise it and say what changed and why.
Next.js implementation structure
Set up a shared class name utility (a cn helper combining clsx and tailwind merge) before building any component, and use it consistently.
Build a small component library rather than one off markup per page:
Button component with two variants only, filled brass or charcoal as primary, outlined or ghost as secondary. No third variant invented halfway through the build. Include a loading state with a restrained spinner, and full keyboard and screen reader support.
Card component with subcomponents for header, title, description, content and footer, used identically for every product card so the visual rhythm never breaks: image, then product name, then fabric or craft note, then price, in that order every time.
Input and textarea components with visible label association, clear error and helper text states, used in the booking and newsletter forms.
Layout templates for the hero and for the collections grid, built once and reused, not rebuilt per section with slightly different spacing.
Configure the token system through Tailwind config or CSS variables, not inline hex codes scattered through components.
Sections the site needs
Sticky header and navigation. Logo, collection categories, Senator Wear, Agbada, Kaftans, Suits and Blazers, Footwear, Accessories, a search control, a wishlist or cart icon, and a booking call to action.
Hero. Full bleed real photography from the showroom, quiet typographic overlay rather than a heavy gradient, a slow crossfade between two to four real images if more than one is sourced, paced like a luxury house rather than a fast carousel. Headline speaks to craft and heritage, not a stock welcome message. Primary action reads Explore the Collection, secondary reads Book a Fitting.
Brand story. The founder's philosophy and what the name 365 means to the house, written as real editorial copy.
Collections grid. Each category its own card, one consistent aspect ratio, a hover state that reveals a second image or a fabric detail, a price range, a link into the category.
Featured and new arrivals. Editorial product cards naming the fabric, a craftsmanship note such as hand embroidery or aso oke, the price, a quick view option.
Lookbook. A full bleed image grid from the real in store photography, styled as an editorial spread.
Craftsmanship. Fabric sourcing, the tailoring process, made to measure options and turnaround time, with the beadwork motif referenced visually here.
Bespoke service. Custom tailoring explained, a measurement booking flow, a consultation form with a date picker.
Size guide. Built into the page as a proper reference, not a link to a PDF.
Testimonials and press. Handled with restraint, no more than a few, no filler quotes.
Showroom. Address, hours, an embedded map, real interior photography, directions, and a way to book an in person styling consultation.
Social proof strip. A grid of recent brand imagery.
FAQ. Shipping, returns, made to measure timelines, care instructions for embroidered and traditional fabrics.
Newsletter signup. Framed as early access to new collections.
Footer. Full sitemap, contact details, social links, showroom address and map, care and returns policy, payment and security information.
Motion
One signature motion moment, the thread or beadwork motif animating in on scroll, rather than movement applied to every element on the page. Micro interactions on hover and focus should be brief, roughly two hundred to three hundred milliseconds. All animation respects prefers reduced motion.
Accessibility checklist, verified before delivery
Color contrast meets WCAG AA, at minimum a 4.5 to 1 ratio for text. Every interactive element reachable and operable by keyboard. Focus indicators visible at all times. Semantic HTML used throughout, nav, main, article, footer. All images carry meaningful alt text describing the actual garment or scene. All form fields have proper label associations. Touch targets are at least 44 by 44 pixels. Animation respects reduced motion settings.
Responsive strategy
Mobile first from 320px upward, with defined breakpoints at small tablet, tablet, desktop and large desktop. Every section tested at each breakpoint, not assumed to reflow correctly.
Copy tone
Editorial, confident, specific to fabric and craft. Hand finished agbada in aso oke cotton, embroidered over fourteen hours reads better than beautiful traditional wear for every occasion. Every product description should read as though it was written by someone who has actually touched the fabric. No exclamation points used as a substitute for real detail.
What is explicitly not wanted
No emoji anywhere in copy or interface labels. No em dashes or en dashes used as punctuation in body copy. No numbered 01 02 03 markers unless the content is a genuine sequence, such as the booking process. No generic hero copy, no stock icon set standing in for the brand's own motif, no third button style invented later in the build, no palette or component chosen because it was the first option in a preset list rather than because it fits this brand.
Deliverable
A fast, responsive, Next.js built luxury retail site using the brand's real Google Maps photography as hero and gallery imagery, a defined and justified token system for color and type, a small reusable component library applied consistently, one restrained signature motif drawn from the actual embroidery visible in the showroom, full accessibility compliance, and every section above completed with real content, not placeholder blocks.Is this allIdentified missing technical and e-commerce components to augment specificationIdentified missing technical and e-commerce components to augment specificationNot quite — a few practical layers are still missing that a real production brief needs. Here's what I'd add:
Checkout and commerce mechanics. How cart, checkout and payment actually work: guest checkout versus account, shipping calculation, currency (naira primary, consider a secondary currency toggle if selling internationally), payment provider integration, order confirmation email content, order tracking page.
SEO and metadata. Page titles and meta descriptions per category, structured data for products (schema.org Product markup), Open Graph images for social sharing, a sitemap and robots file, canonical URLs for product variants.
Error and empty states. A 404 page that matches the brand voice rather than a default framework page, an empty cart state, an empty search results state, a form submission failure state, each written in the interface's voice rather than left as browser defaults.
Performance. Image optimization strategy for the real photography being sourced (next/image, proper srcset, lazy loading below the fold), a target Lighthouse score, font loading strategy so the display face does not cause layout shift.
Legal and trust pages. Terms of service, privacy policy, returns and exchange policy as real pages, not footer links to nothing.
Admin and inventory reality. Whether stock levels are static content edited manually, or need to sync to a real inventory source. This decides whether the build is a marketing site with a contact based ordering flow, or a full commerce platform with live inventory.
Analytics and measurement. What events matter to the business: fitting bookings, newsletter signups, add to cart, so the build wires up tracking rather than leaving it for later.
Brand assets. Favicon, social preview image, email template styling for order and newsletter emails, so the identity carries past the site itself.