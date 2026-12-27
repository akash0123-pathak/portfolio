# Akash Pathak Portfolio

Static portfolio for Akash Pathak, deployed on Vercel. The TCS experience arrows open accessible project detail dialogs. The resume is served from the repository root.

## Local preview

Run `python -m http.server 8000` from the repository root, then open `http://localhost:8000`.

The chat API route needs a Vercel Functions runtime and a `GROQ_API_KEY` environment variable. `GROQ_MODEL` is optional; it defaults to `llama-3.1-8b-instant`.

## Deploy

Import this repository into Vercel with the repository root as the project root. Add `GROQ_API_KEY` in the Vercel project environment settings for the portfolio assistant.
