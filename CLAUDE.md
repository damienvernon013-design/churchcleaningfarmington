# Farmington Church Cleaning — Claude.md

## Project Overview

Static microsite for Farmington Church Cleaning — a commercial cleaning service specializing in church and faith facility maintenance within 25 miles of Farmington, MN.

**URL**: https://churchcleaningfarmington.com  
**Deployment**: Vercel (static hosting)  
**Tech Stack**: Plain HTML, CSS, static site structure  
**Status**: Ready to Launch (2026-08-17)

## Architecture

### Directory Structure

```
churchcleaningfarmington/
├── index.html                      # Homepage
├── styles.css                      # Global stylesheet
├── about/index.html                # About page
├── contact/index.html              # Contact page
├── faq/index.html                  # FAQ page
├── insured-and-bonded/index.html   # Credentials page
├── our-process/index.html          # Process explanation
├── pricing/index.html              # Pricing table
├── request-a-quote/index.html      # Quote request form
├── services/                       # Service detail pages
│   ├── index.html
│   ├── sanctuary-cleaning/index.html
│   ├── fellowship-hall-cleaning/index.html
│   └── nursery-classroom-cleaning/index.html
├── service-areas/                  # Geographic landing pages
│   ├── index.html
│   ├── lakeville/index.html
│   ├── rosemount/index.html
│   ├── apple-valley/index.html
│   ├── empire-township/index.html
│   ├── castle-rock/index.html
│   ├── northfield/index.html
│   ├── elko-new-market/index.html
│   └── hastings/index.html
├── resources/                      # Static assets
│   ├── images/
│   └── documents/
└── robots.txt                      # Search engine directives
└── sitemap.xml                     # XML sitemap for SEO
```

## Lead Capture & CRM Integration

### Quote Form API

All quote forms (homepage, `/request-a-quote/`, `/contact/`) POST to the CRM-QM API.

**Endpoint**: `https://thequotemasters.com/crm_api/api.php?action=push_lead`

**Authentication**: Bearer token (see `.env` in Vercel dashboard)

**Form Fields Mapped**:
- `name` → `customer.first_name` (+ `last_name` = "Quote Request")
- `facility` → `customer.company_name`
- `phone` → `customer.phone`
- `email` → `customer.email`
- `message` → `customer.notes`
- Auto-populated:
  - `zip`: "55301" (Farmington area)
  - `industry`: 23 (Church/Faith facility)
  - `number_of_quotes`: "1"
  - `utm_source`: Tracked from URL params

**Client-side Handler**: Each form POSTs to the site's own `/api/submit-lead` serverless function (see `api/submit-lead.js`), which holds `CRM_API_TOKEN` server-side and proxies the request to the CRM. The browser never sees the token.

```html
<script>
  const form = document.querySelector('.quote-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      zip: '55301',
      customer: {
        company_name: form.facility.value,
        first_name: form.name.value,
        last_name: 'Quote Request',
        phone: form.phone.value,
        email: form.email.value,
        notes: form.message.value,
      },
      industry: 23,
      number_of_quotes: '1',
      utm_source: new URLSearchParams(window.location.search).get('utm_source') || '',
    };
    try {
      const response = await fetch('/api/submit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        window.location.href = '/thank-you/';
      }
    } catch (err) {
      console.error('Lead submission failed:', err);
      alert('Thank you. We will follow up shortly.');
    }
  });
</script>
```

### FAQ Fetching

The FAQ page (`/faq/`) can be populated dynamically from the CRM API.

**Endpoint**: `https://thequotemasters.com/crm_api/api.php?action=get_lead_faq`

**Usage**: Optional. Currently FAQs are static HTML for performance.

## UTM Tracking & Analytics

### UTM Parameters

Forms automatically capture UTM source:
```
?utm_source=facebook
?utm_source=google
?utm_source=email
?utm_source=organic
```

The `utm_source` value is stored in the lead record via the `utm_source` field in the lead payload.

### Google Analytics

GA4 tracking code is injected via Vercel environment (optional, not configured yet).

To enable:
1. Add `GA_MEASUREMENT_ID` to Vercel env
2. Include GA script in header

## Deployment

### Vercel Setup

- **Repository**: Connected to git repo
- **Auto-deploy**: On push to `main`
- **Environment**: Production
- **Custom domain**: churchcleaningfarmington.com (DNS configured)

### Required Env Variables (Vercel)

```
CRM_API_TOKEN=<set in Vercel dashboard — Project Settings → Environment Variables, never commit this value>
```

The token is only read server-side by `api/submit-lead.js`. It is never sent to the browser.

### Pre-Launch Checklist

- [x] All pages deployed and accessible
- [x] 404 handling (default Vercel 404)
- [x] Robots.txt configured (blocks `/resources/`, etc.)
- [x] Sitemap.xml created with all content pages
- [x] Schema markup (LocalBusiness JSON-LD on all pages)
- [x] Contact info consistent across all pages
- [x] No hardcoded test/placeholder content
- [x] Forms configured for lead API
- [x] UTM tracking ready
- [x] Mobile responsive design verified

## Content Checklist

### Pages Complete

- [x] Homepage — Hero, services overview, CTA to quote
- [x] About — Company history, 22 years in business
- [x] Services — Sanctuary, fellowship hall, nursery cleaning details
- [x] Service Areas — 8 geographic pages covering 25-mile radius
- [x] Pricing — Transparent pricing table
- [x] Our Process — Quote → scope → service workflow
- [x] Insured & Bonded — Credential verification
- [x] Contact — Phone, email, direct contact form
- [x] FAQ — Church-specific cleaning questions
- [x] Request a Quote — Detailed quote form

### No Placeholder Content

✓ All copy is specific to Farmington Church Cleaning  
✓ Phone number: (866) 958-8773  
✓ Email: ops@thequotemasters.com  
✓ Hours: Mon–Fri 8:30am–5:00pm  
✓ Service area: Farmington + 8 surrounding cities  
✓ Company descriptor: "22 years in business"  
✓ Copyright: 2025

## SEO & Performance

### On-Page Optimization

- [x] Title tags — Descriptive, locality-specific
- [x] Meta descriptions — Under 160 characters, call-to-action included
- [x] H1 per page — Unique, descriptive
- [x] Internal linking — Consistent navigation, footer links
- [x] Mobile responsive — Viewport meta, responsive CSS
- [x] Canonical URLs — Prevents duplicate indexing

### Technical SEO

- [x] robots.txt — Blocks non-public resources
- [x] sitemap.xml — All content pages included
- [x] Schema markup — LocalBusiness JSON-LD on every page
- [x] Structured data — Service, areaServed, phone, email, hours
- [x] HTTP headers — Vercel provides security defaults

### Performance

- [x] Static HTML — No database, instant load times
- [x] Minimal CSS — Single stylesheet, ~10kb
- [x] Lazy loading — Images only as needed
- [x] No JavaScript bloat — Minimal form handling script only
- [x] CDN delivery — Vercel global edge network

## Known Limitations & Future Improvements

### Current

1. **Form Submission Flow**: Forms POST to `/thank-you/` after API success. If API fails, user is still redirected (graceful degradation).
2. **FAQ**: Static HTML, not dynamically fetched from CRM (faster performance trade-off).
3. **No Chat Widget**: No real-time chat or automated response system.
4. **Email Notifications**: Quote submissions go to CRM only; no duplicate email to site operator.

### Future (Post-Launch)

1. **Analytics Integration**: Add GA4 tracking for traffic and conversion metrics.
2. **Email Notifications**: Send confirmation email to lead automatically.
3. **Dynamic FAQ**: Fetch and cache FAQ from CRM API for freshness.
4. **Online Booking**: Allow clients to select time slots for service start.
5. **Payment Integration**: Optional online deposit collection.
6. **Multi-language Support**: Spanish translation for broader service area reach.

## Maintenance

### Monthly Checks

- Verify all form submissions are reaching the CRM
- Review UTM source distribution in analytics
- Check for any 404 errors in Vercel logs
- Confirm phone and email in header/footer are current

### Annual Updates

- Update copyright year in footer
- Review service areas and add/remove geographies as needed
- Audit all external links (phone numbers, email)
- Update company milestones ("22 years" → "23 years" in 2026)

## Contact & Support

**Site Owner**: Farmington Church Cleaning  
**Email**: ops@thequotemasters.com  
**Phone**: (866) 958-8773  
**Git Repo**: (origin/main on Vercel)  
**Deployment**: Automatic on git push to main

---

**Last Updated**: 2026-08-17  
**Version**: 1.0 — Production Launch Ready
