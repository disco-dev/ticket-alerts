# Ticket Scraper and Telegram Alert

Node.js script to scrape ticket prices from StubHub (more coming soon) and sends an alert via a Telegram Bot (@NewTicketsBot). Thanks to https://github.com/coryshaw/stubhub-price-alerts for the initial code.

## Dependencies

- puppeteer-extra
- puppeteer-extra-plugin-stealth
- dotenv
- node-telegram-bot-api

## Installation

1. Clone this repository:

```
git clone https://github.com/disco-dev/ticket-alerts.git
cd ticket-alerts
```

2. Install the required dependencies:

```
npm install
```

3. Create a `.env` file in the project root directory and add the following environment variables:

```
PRICE_ALERT_THRESHOLD=<price_threshold_for_alerts>
TELEGRAM_TOKEN=<bot_token_provided_by_telegram>
```

## Usage

1. Modify the `url` variable in the main script to point to an array of desired StubHub event pages.

2. Adjust the `scrapeFrequency` variable to set the desired interval between scrapes (e.g., 60000 milliseconds for 1 minute).

3. Run the script:

```
node .
```

The script will start scraping the StubHub event page at the specified interval. If the ticket price is below the threshold set in the `.env` file, it will send a Telegram message with the price and listing URL so you can quickly act on purchasing tickets.

## Disclaimer

Please note that this project is for educational purposes only. Always comply with StubHub's terms of service and respect the websites you are scraping.
