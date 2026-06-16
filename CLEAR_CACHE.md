# Clear Next.js Cache

If you're seeing a blank white screen or 404 errors, run these commands:

1. Stop your dev server (Ctrl+C or Cmd+C)

2. Clear the cache:
```bash
rm -rf .next
rm -rf node_modules/.cache
```

3. Restart the dev server:
```bash
npm run dev
```

The website should now load properly.
