# Sikar Home Services

Website for [sikarhomeservices.in](https://sikarhomeservices.in) — static HTML/CSS/JS, hosted on Netlify (no build step).

## Contact numbers
- Main (WhatsApp + call, service + medical): 70232 45600
- Second (call): 98287 66076
- WhatsApp support only (owner, no calls): 95218 73011

Numbers `js/providers.js` (`CONTACT`) aur `index.html` ke `tel:` / `wa.me` links mein hain — badalne par dono jagah update karein.

## Local preview
```
python -m http.server 5174
```

## Service pages (SEO)
`tools/generate-pages.js` se `/<service>-sikar/` pages, `thank-you`, `404.html` aur `sitemap.xml` bante hain.
Content badalna ho to us file mein edit karke chalayein: `node tools/generate-pages.js`

## Booking form
Netlify Forms (`name="booking"`). Submissions Netlify dashboard → Forms mein aate hain.
Email ke liye: Netlify → Project configuration → Notifications → Form submission notifications → Add → Email.
