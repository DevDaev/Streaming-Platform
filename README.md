# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Movies API component

This project includes a `MovieApi` React component that can fetch movie lists.

- To use TheMovieDB (TMDB) popular endpoint, create a `.env` file at the project root with your key:

```env
VITE_TMDB_KEY=your_tmdb_api_key_here
```

- Example usage in `src/App.jsx`:

```jsx
import MovieApi from "./components/MoviesApi";

function App() {
  return <MovieApi apiKey={import.meta.env.VITE_TMDB_KEY} />;
}

export default App;
```

You can also pass a custom `apiUrl` prop to `MovieApi` to load from another endpoint.
