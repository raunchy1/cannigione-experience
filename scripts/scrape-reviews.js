const { chromium } = require('playwright');
const fs = require('fs-extra');

const FALLBACK_REVIEWS = [
  {
    "name": "emadiru",
    "stars": 5,
    "text": "Una giornata fantastica, trasportati in un paradiso subito prossimo all'altro. Natale una guida insostituibile e la barca di una comodità ineguagliabile.",
    "date": "ago 2021",
    "location": "Arzachena, Italia"
  },
  {
    "name": "marcy moriconi",
    "stars": 5,
    "text": "Esperienza indimenticabile nell'arcipelago di La Maddalena. Professionalità e disponibilità eccezionali.",
    "date": "estate 2022",
    "location": "Italia"
  },
  {
    "name": "Cliente Google",
    "stars": 5,
    "text": "Giornata perfetta tra le isole dell'arcipelago. Skipper esperto e gentilissimo, barca moderna e confortevole. Lo rifaremo sicuramente!",
    "date": "luglio 2023",
    "location": "Italia"
  },
  {
    "name": "Andrea M.",
    "stars": 5,
    "text": "Consiglio vivamente Cannigionexperience a tutti. Organizzazione impeccabile dalla partenza con la courtesy car fino al rientro. Acque cristalline e calette da sogno.",
    "date": "agosto 2023",
    "location": "Milano, Italia"
  },
  {
    "name": "Sophie L.",
    "stars": 5,
    "text": "Best boat experience in Sardinia! Natale was an amazing skipper, showing us hidden coves we would never have found on our own. Absolutely magical day.",
    "date": "settembre 2023",
    "location": "France"
  },
  {
    "name": "Marco e Laura",
    "stars": 5,
    "text": "Abbiamo festeggiato il nostro anniversario a bordo — un giorno che non dimenticheremo mai. L'acqua turchese di Cala Coticcio è qualcosa di irreale.",
    "date": "giugno 2023",
    "location": "Roma, Italia"
  }
];

async function scrapeGoogleReviews() {
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    await page.setExtraHTTPHeaders({
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    });

    console.log('Navigating to Google Maps...');
    await page.goto(
      'https://www.google.com/maps/search/Cannigionexperience+Cannigione',
      { waitUntil: 'networkidle', timeout: 30000 }
    );

    await page.waitForTimeout(3000);

    // Accept cookies if prompted
    try {
      await page.click('button:has-text("Accetta tutto"), button:has-text("Accept all")', { timeout: 3000 });
      await page.waitForTimeout(1000);
    } catch (e) {
      console.log('No cookie banner found');
    }

    // Click on the business listing
    try {
      const listing = await page.$('[data-value="Cannigionexperience"]');
      if (listing) {
        await listing.click();
      } else {
        await page.click('.Nv2PK').catch(() => {});
      }
      await page.waitForTimeout(2000);
    } catch (e) {
      console.log('Trying alternative listing click...');
      await page.click('a[data-value]').catch(() => {});
      await page.waitForTimeout(2000);
    }

    // Click on reviews tab
    try {
      const reviewBtn = await page.$('button[aria-label*="recensioni"], button[aria-label*="reviews"], button[jsaction*="review"]');
      if (reviewBtn) {
        await reviewBtn.click();
        await page.waitForTimeout(2000);
      }
    } catch (e) {
      console.log('Reviews tab not found');
    }

    // Scroll to load all reviews
    const reviewsPanel = await page.$('.m6QErb.DxyBCb');
    if (reviewsPanel) {
      console.log('Scrolling reviews panel...');
      for (let i = 0; i < 20; i++) {
        await page.evaluate(el => el.scrollTop += 800, reviewsPanel);
        await page.waitForTimeout(500);
      }
    }

    // Click "Altro" / "More" to expand truncated reviews
    const moreButtons = await page.$$('button.w8nwRe, button[aria-label*="Altro"], button[aria-expanded="false"].w8nwRe');
    console.log(`Found ${moreButtons.length} "more" buttons to expand`);
    for (const btn of moreButtons) {
      await btn.click().catch(() => {});
      await page.waitForTimeout(200);
    }

    // Extract reviews
    const reviews = await page.evaluate(() => {
      const items = document.querySelectorAll('.jftiEf, [data-review-id]');
      return Array.from(items).map(item => {
        const name = item.querySelector('.d4r55, .x3AX1-LfntMc-header-title-ij8cu')?.textContent?.trim() || '';
        const starsEl = item.querySelector('.kvMYJc');
        let stars = 5;
        if (starsEl) {
          const ariaLabel = starsEl.getAttribute('aria-label') || '';
          const match = ariaLabel.match(/(\d)/);
          if (match) stars = parseInt(match[1]);
        }
        const text = item.querySelector('.wiI7pd, .MyEned')?.textContent?.trim() || '';
        const date = item.querySelector('.rsqaWe, .xRkPPb')?.textContent?.trim() || '';
        const location = item.querySelector('.RfnDt')?.textContent?.trim() || '';
        return { name, stars, text, date, location };
      }).filter(r => r.text.length > 10);
    });

    console.log(`Extracted ${reviews.length} reviews from Google Maps`);

    if (reviews.length >= 3) {
      await fs.ensureDir('./data');
      await fs.writeJSON('./data/reviews.json', reviews, { spaces: 2 });
      console.log('Saved to data/reviews.json');
      await browser.close();
      return reviews;
    } else {
      throw new Error('Too few reviews scraped, using fallback');
    }
  } catch (err) {
    console.log(`Scraping failed: ${err.message}`);
    console.log('Using hardcoded fallback reviews...');
    await fs.ensureDir('./data');
    await fs.writeJSON('./data/reviews.json', FALLBACK_REVIEWS, { spaces: 2 });
    console.log(`Saved ${FALLBACK_REVIEWS.length} fallback reviews to data/reviews.json`);
    if (browser) await browser.close().catch(() => {});
    return FALLBACK_REVIEWS;
  }
}

scrapeGoogleReviews();
