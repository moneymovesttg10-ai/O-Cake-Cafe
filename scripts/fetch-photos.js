const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

// Target business name and location
const BUSINESS_NAME = 'O Cake Cafe Philadelphia';

function isValidGoogleUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  try {
    const u = new URL(url);
    if (u.protocol !== 'https:') return false;
    const host = u.hostname;
    return host.endsWith('googleusercontent.com') || host.endsWith('ggpht.com');
  } catch {
    return false;
  }
}

/** Normalize Google CDN URLs to high-res (=s1200) and drop invalid ones. */
function normalizeGoogleUrl(url) {
  if (!isValidGoogleUrl(url)) return null;
  let cleaned = url.replace(/=(?:s\d+|w\d+)(?:-[a-z0-9]+)*$/i, '');
  try {
    const u = new URL(cleaned);
    u.search = '';
    cleaned = u.toString().replace(/\/$/, '');
  } catch {
    return null;
  }
  if (!/=s1200$|=w1200$/.test(cleaned)) {
    cleaned = cleaned.replace(/=$/, '') + '=s1200';
  }
  return cleaned;
}

async function fetchRealPhotos() {
  console.log(`Launching browser to search photos for "${BUSINESS_NAME}"...`);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();

    // Set standard viewport and browser headers
    await page.setViewport({ width: 1280, height: 800 });
    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    );

    // Search Google Images for real business photos
    const searchUrl = `https://www.google.com/maps/place/O+Cake+Cafe/@39.9554156,-75.1561235,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhCJgdmF5cBv4UQUefY6XFFr!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAHRPTWma3PnutYCqNty7-dmgnDo-Dx4jjdggkj_wNCmYm3gp1mAM8D1ZzlpBjoQj2rnARKtc5Mz-2aubCIKPXkr5_cVeS2f4XXrTFx89cSxwLrs5p2crZa31a44XFV02oa3UeOZg50UtJS5EI6U%3Dw203-h270-k-no!7i4284!8i5712!4m9!3m8!1s0x89c6c7c20e08107b:0x3cec03a4e8c85d17!8m2!3d39.9555314!4d-75.1560658!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11yl6zbhyw?entry=ttu&g_ep=EgoyMDI2MDcyNi4wIKXMDSoASAFQAw%3D%3D`;
    await page.goto(searchUrl, { waitUntil: 'networkidle2', timeout: 30000 });

    // Scroll down slightly to trigger lazy-loading
    await page.evaluate(() => window.scrollBy(0, 1000));
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Scrape valid photo URLs
    const photos = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      const urls = new Set();

      imgs.forEach((img) => {
        const src = img.src || img.getAttribute('data-src');
        if (
          src &&
          src.startsWith('http') &&
          !src.includes('googlelogo') &&
          !src.includes('gstatic.com') &&
          !src.includes('favicon')
        ) {
          urls.add(src);
        }
      });

      return Array.from(urls);
    });

    const normalized = [
      ...new Set(photos.map(normalizeGoogleUrl).filter(Boolean)),
    ];

    console.log(
      `Found ${photos.length} photos, ${normalized.length} valid Google CDN URLs for ${BUSINESS_NAME}.`
    );

    if (normalized.length === 0) {
      console.log('No valid photos extracted.');
      return;
    }

    // Map real photos into template sections
    const templateMedia = {
      hero: normalized[0] || '',
      about: normalized[1] || '',
      features: normalized[2] || '',
      products: {
        cheesecake: normalized[3] || '',
        bento: normalized[4] || '',
        matcha: normalized[5] || '',
        boba: normalized[6] || '',
        soypudding: normalized[7] || '',
        mochi: normalized[8] || '',
      },
      storefront: normalized[9] || '',
      gallery: normalized.slice(10),
    };

    const outputDir = path.join(process.cwd(), 'public', 'client-media');
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(
      path.join(outputDir, 'config.json'),
      JSON.stringify(templateMedia, null, 2) + '\n'
    );

    console.log('Saved mapped photos to /public/client-media/config.json');
  } catch (err) {
    console.error('Error fetching photos:', err.message);
  } finally {
    await browser.close();
  }
}

fetchRealPhotos();
