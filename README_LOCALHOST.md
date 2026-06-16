# Running Local Host

## Prerequisites
- Node.js (version 18 or higher recommended)
- npm or yarn package manager

## Steps to Run

1. **Open Terminal**
   - On Mac: Press `Cmd + Space`, type "Terminal", press Enter
   - Navigate to your project folder:
     ```bash
     cd /Users/Rehansheak/personal-website
     ```

2. **Install Dependencies** (if not already installed)
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Access Your Website**
   - Open your browser
   - Navigate to: `http://localhost:3000`
   - The website will automatically reload when you make changes

## Alternative Commands

- **Build for Production**: `npm run build`
- **Start Production Server**: `npm start`
- **Check for Issues**: `npm run lint`

## Troubleshooting

If port 3000 is already in use:
- The terminal will show an error
- You can either:
  - Stop the other process using port 3000
  - Or modify the port in `package.json` scripts

## Quick Reference
```bash
# Navigate to project
cd /Users/Rehansheak/personal-website

# Install dependencies (first time only)
npm install

# Run development server
npm run dev

# Open browser to
http://localhost:3000
```
