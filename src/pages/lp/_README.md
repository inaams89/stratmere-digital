# Landing pages

Add paid-traffic landing pages here as `src/pages/lp/<slug>.astro`. They are excluded from the sitemap and `noindex` by default.

```astro
---
import LandingLayout from '../../layouts/LandingLayout.astro';
import ContactForm from '../../components/sections/ContactForm.astro';
---
<LandingLayout title="AI receptionist for trades | Stratmere Digital" description="...">
  <section class="hero-bg on-navy"><div class="container-x py-20"><h1 class="!text-white">...</h1></div></section>
  <section class="section"><div class="container-x"><ContactForm formName="lp-ai-receptionist" /></div></section>
</LandingLayout>
```

Pass `noindex={false}` only if you want the page indexed.
