# Jiayi Wang — Personal Academic Website

A responsive, one-page Next.js portfolio for ECON 3916 Lab 25.

## Preview locally

Install Node.js LTS, then open Terminal in this directory:

```sh
npm install
npm run dev
```

Visit http://localhost:3000. For a production check, run `npm run build` and `npm start`.

## Publish to GitHub and Vercel

After reviewing the site and confirming the portrait and email are suitable for public viewing:
1. Create a new public GitHub repository named `jiayi-wang-portfolio`.
2. Upload the contents of this folder, including `app`, `public`, and `package.json`. Do not upload `node_modules` or `.next`.
3. In https://vercel.com/new import that repository; select Next.js if not detected automatically. Deploy with default settings.
4. Open the resulting .vercel.app URL on desktop and phone. Check both project repository links and the dashboard.
5. Submit the live site URL and the portfolio repository URL to Canvas.

## Numerical verification

The saved outputs in the final project's ECON_3916_Milestone_3_Final.ipynb show:
- Cleaned rows: 558,799 (not displayed)
- Held-out sales: 101,237
- Ridge test MAE: 2,899.08 USD
- Gradient boosting test MAE: 2,191.12 USD
- Gradient boosting test R²: 0.85
- Historical dataset: 2014–2015; held-out period June–July 2015

The midterm title and qualitative finding follow its README: https://github.com/Jiayi-Eva-Wang/econ3916-midterm-project. No numerical coefficient is quoted on the website.

Personal education dates supplied by the site owner. No GPA, home address, student ID, birth date, phone number or resume PDF is included. LinkedIn is omitted until a URL is provided.
