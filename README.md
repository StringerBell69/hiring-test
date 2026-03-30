## Setup Instructions

1. **Install dependencies:**  
  
   ```bash
   bun install
   # or
   npm install
   ```

2. **Environment Variables:**  
   To avoid strict rate limits, you can provide a [GitHub Token](https://github.com/settings/tokens/new).

  

   ```bash
   cp .env.example .env
   ```
   Example of what your `.env` should look like:
   ```env
   VITE_GITHUB_TOKEN="ghp_..."
   ```

3. **Run the application:**

   ```bash
   bun run dev
   # or
   npm run dev
   ```

