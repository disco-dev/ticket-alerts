import puppeteer from "puppeteer-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";

puppeteer.use(StealthPlugin());

async function scrapeStubHub(url) {
  console.log("scrapeStubHub()");
  console.log("starting puppeteer");
  const browser = await puppeteer.launch({
    args: ["--ignore-certificate-errors"],
    headless: true,
  });
  console.log("creating new page");
  const page = await browser.newPage();
  console.log("visiting page", url);
  await page.goto(url, { timeout: 500000 });
  console.log("page loaded");
  page.on("console", (msg) => {
    console.log("Browser console:", msg.text());
  });
  const ticket = await page.evaluate(() => {
    const element = document.querySelector("[data-listing-id]");

    if (!element) {
      return null;
    }

    const listingId = element.getAttribute("data-listing-id");

    const findPriceElement = (node) => {
      if (
        node.nodeType === Node.TEXT_NODE &&
        node.textContent.trim().startsWith("$")
      ) {
        return node.parentNode;
      }

      for (const child of node.childNodes) {
        const result = findPriceElement(child);
        if (result) {
          return result;
        }
      }

      return null;
    };

    const priceElement = findPriceElement(element);
    const sectionElement = element.querySelector('[data-listing-cta-id]');

    if (priceElement) {
      const priceText = priceElement.textContent.trim();
      const price = parseFloat(priceText.replace("$", "").replace(",", ""));

      let section;
      if (sectionElement) {
        section = sectionElement.textContent.replace('Row', ' Row');
      }

      return {
        listingId,
        price,
        section,
      };
    }

    return null;
  });

  console.log("closing browser");
  await browser.close();
  console.log("returning ticket");
  return ticket;
}

const scrapeAndAlert = async (url, bot, chatId) => {
  const ticket = await scrapeStubHub(url);
  console.log("Stubhub Ticket:", ticket);
  const urlObj = new URL(url);
  const {quantity} = urlObj.searchParams;
  urlObj.search = '';
  const listingUrl = `${urlObj.toString()}?quantity=${quantity}&listingId=${ticket.listingId}`;

  if (ticket && ticket.price < process.env.PRICE_ALERT_THRESHOLD) {
    bot.sendMessage(chatId, `Stubhub - ${ticket.section} - $${ticket.price}: ${listingUrl}`)
  }
};

export const scrape = async (urls, bot, chatId) => {
  const scrapeInterval = async () => {
    console.log("running scrape");
    for (const url of urls) {
      scrapeAndAlert(url, bot, chatId);
    }
  };
  // Set the interval to run the scrapeStubHub function every X milliseconds
  // (e.g., 300000 milliseconds = 5 minutes)
  const scrapeFrequency = 60_000;
  setInterval(scrapeInterval, scrapeFrequency);
};
