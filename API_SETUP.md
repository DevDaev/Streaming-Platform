# API Configuration Guide

This project uses multiple free APIs to fetch real data. Follow these steps to set up each service:

## 1. Movie & Series API (TMDB - The Movie Database)

1. Visit https://www.themoviedb.org/settings/api
2. Sign up for a free account if you don't have one
3. Copy your API Key
4. Add to your `.env.local` file:
   ```
   VITE_TMDB_API_KEY=your_api_key_here
   ```

## 2. Music API (Last.fm)

1. Visit https://www.last.fm/api/account/create
2. Fill in the form to create a new API application
3. Copy your API Key
4. Add to your `.env.local` file:
   ```
   VITE_LASTFM_API_KEY=your_api_key_here
   ```

## 3. Photos API (Unsplash)

1. Visit https://unsplash.com/oauth/applications
2. Create a new application
3. Copy your Access Key
4. Add to your `.env.local` file:
   ```
   VITE_UNSPLASH_API_KEY=your_api_key_here
   ```

## Setting Up Environment Variables

1. Create a `.env.local` file in the project root (`project_az/` directory)
2. Add all three API keys:

   ```
   VITE_TMDB_API_KEY=your_tmdb_api_key
   VITE_LASTFM_API_KEY=your_lastfm_api_key
   VITE_UNSPLASH_API_KEY=your_unsplash_api_key
   ```

3. Restart your development server for changes to take effect:
   ```bash
   npm run dev
   ```

## Testing the Setup

Once you've added the API keys:

- The Movies component will show popular movies from TMDB
- The Series component will show popular TV series from TMDB
- The Music component will show popular tracks from Last.fm
- The Photos component will show photos from Unsplash

Each component includes a search feature that will query the respective API in real-time.

## Notes

- All APIs have free tiers suitable for development and testing
- API calls may take a few seconds to respond depending on your internet connection
- The components handle errors gracefully and display appropriate messages
- Search functionality will only work after you've properly configured the API keys
