# Mir Mosaraf Hossain Portfolio

## Local setup
1. Install Node.js 20.19+ or 22.12+ (LTS).
2. Open this folder in VS Code (the folder containing package.json).
3. Open Terminal > New Terminal.
4. Run `npm install`, then `npm run dev`.
5. Open the Local URL printed in the terminal (usually http://localhost:5173/).

## Photo
The supplied portrait is public/Photograph.webp and is the default in both Intro and About. Replace this file to change it for everyone. The existing in-page upload saves an override only in the current browser's localStorage; it does not update the deployed site. To see the default again, clear the localStorage key mmh_portfolio_photo_webp for this site in browser developer tools.

## Production
Run `npm run build` to generate dist/. Run `npm run preview` to preview the build. Deploy dist/ to a static host. For Vercel, use Vite preset, build command npm run build, output directory dist.

## Notes
The contact form opens the visitor's email application; it does not send email from a server. The visitor must send the message there. No backend is included. External links and certificate data are preserved from the supplied code. Google Fonts requires internet access; fallback fonts are configured. Dependencies must be installed before running.
