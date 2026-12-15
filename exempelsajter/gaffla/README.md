# Gaffla (fiktiv exempelsajt)

Säljexempel för restauranger med lunchbuffé + pizza/pasta, byggt 2026-12-15
för att visa Restaurang Mix hur en modern sajt kan se ut. Restaurangen,
adressen, priserna och rätterna är påhittade. Telefonnumret 070-174 06 42
ligger i PTS serie för fiktiva nummer. Sajten är noindex.

- Innehåll: `src/lib/data.ts`
- Foton: Unsplash (fri licens), hämtas direkt från Unsplash-CDN, id i `foton`.
- Dagens buffé, öppet nu och dagens rad i öppettiderna räknas ut i
  webbläsaren i svensk tid.

```
npm ci
npm run dev      # http://localhost:3011
npm run build && npm run lint
```

Deploy: Vercel-projektet `gaffla-umea` (team snajp-support), länkat från den
här mappen: `vercel deploy --prod --yes`.
