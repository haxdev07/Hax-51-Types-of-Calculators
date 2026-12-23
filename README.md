# Calculate Your Life (Hax)

A futuristic, fully responsive calculator website with 51 calculators (finance, daily life, health, land & home, education, math). Installable as an app on Android and iPhone (PWA). Works offline after the first visit.

## Features

- 51 calculators in 6 categories
- Search by name, or filter by category
- Results update as you type
- Indian rupee and Indian number formatting
- Installable app (PWA) with offline support
- Plain HTML, CSS and JavaScript. No framework, no build step

## Calculators

### Finance (20)
EMI / Loan, True cost of a loan, Home buying total cost, SIP / Mutual fund, Compound interest / Lumpsum, Simple interest, Fixed deposit (FD), Recurring deposit (RD), GST / VAT, Inflation, ROI, Break-even, Savings goal timeline, Debt payoff, Emergency fund, Retirement corpus, Salary in-hand, Hourly to monthly pay, Freelance rate, Subscription cost over time

### Daily (12)
Percentage, Discount / sale price, Tip and bill split, Age, Date difference, Fuel cost, Unit converter, Price per unit compare, Appliance electricity, Trip cost splitter, Commute cost, How long will it last

### Health (5)
BMI, Calories / BMR, Water intake, Pregnancy due date, Ideal weight

### Land & Home (5)
Land unit converter (includes gaj, cent, guntha, bigha), Area (rectangle), Land price per sq ft, Paint needed, Tiles needed

### Education (4)
CGPA to percentage, Marks percentage, Attendance, GPA (4.0 scale)

### Math & Tech (5)
Basic + scientific calculator, Quadratic equation, Average and statistics, Binary / hex converter, Fraction to decimal

## Run it locally

```
git clone https://github.com/haxdev07/Hax-51-Types-of-Calculators.git
cd Hax-51-Types-of-Calculators
python -m http.server 8000
```

Open `http://localhost:8000`. Opening `index.html` directly also runs the calculators, but installing and offline mode need a server.

## Project structure

```
index.html      page layout
style.css       theme and responsive design
app.js          all calculators and UI logic
sw.js           service worker (offline cache)
manifest.json   app name, icons, colours
icons/          app icons
```

## Put it online (GitHub Pages, free)

1. Open your repository on GitHub.
2. Go to Settings > Pages > Source: `main` branch, `/ (root)`. Save.
3. Your site opens at `https://YOUR-USERNAME.github.io/REPO-NAME/` in about a minute.

## Install as an app

- **Android (Chrome):** open the site, tap **Install app** or menu > Add to Home screen.
- **iPhone (Safari):** tap Share > Add to Home Screen.

## Get a real APK

1. Open https://www.pwabuilder.com and paste your GitHub Pages link.
2. Choose Android, then Download. You get an APK/AAB to install or publish on Play Store.

## Add a new calculator

Open `app.js` and copy any `add(...)` line: category, icon, name, input fields, and a function that returns `[label, value]` rows.

## Updating the app

The service worker serves files from its cache. After changing any file, change `hax-v1` in `sw.js` (for example to `hax-v2`), otherwise returning visitors keep seeing the old version.

## Disclaimer

Results are estimates for guidance. Check with your bank or advisor before big decisions.
