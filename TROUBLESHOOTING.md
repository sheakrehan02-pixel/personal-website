# Troubleshooting Blank Page

If you see a blank page, try these steps:

## Quick Fixes

1. **Hard Refresh Browser**
   - Mac: `Cmd + Shift + R`
   - Windows: `Ctrl + Shift + R`

2. **Check Browser Console**
   - Press `F12` or `Cmd+Option+I` (Mac) / `Ctrl+Shift+I` (Windows)
   - Look for red error messages
   - Share any errors you see

3. **Clear Browser Cache**
   - Chrome: Settings > Privacy > Clear browsing data
   - Or use Incognito/Private mode

4. **Check Terminal**
   - Look for any build errors in the terminal where `npm run dev` is running

## Common Issues

### Issue: Blank white/black page
**Solution**: The entry overlay should auto-dismiss after 2 seconds. If not, check browser console.

### Issue: "Module build failed" error
**Solution**: 
```bash
rm -rf .next node_modules package-lock.json
npm install
npm run dev
```

### Issue: Permission errors
**Solution**:
```bash
chmod -R u+rw node_modules
npm run dev
```

## Debug Steps

1. Open browser console (F12)
2. Check for JavaScript errors
3. Check Network tab - are files loading?
4. Check if `http://localhost:3000` shows any HTML

## Still Not Working?

Share:
- Browser console errors (F12)
- Terminal output from `npm run dev`
- What you see (blank white, blank black, error message?)

