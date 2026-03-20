# Recipe Book — Agent Reference Document

## What you are building

A recipe book web application built with pure React (Vite) and CSS Modules. The app allows users to browse recipes loaded from a local JSON file, search by name, filter by ingredient, view a recipe in detail, and save or remove favorites.

This project is structured as a learning example. Build it feature by feature, in the order of the blocks below. Each block maps to a specific set of React concepts. Do not skip ahead or merge blocks together.

---

## Stack

- **Framework:** React 18 with Vite
- **Styling:** CSS Modules (one `.module.css` file per component)
- **Data source:** A local `recipes.json` file — no backend, no API calls
- **Language:** JavaScript (no TypeScript)
- **Routing:** React Router v6

---

## Project structure

```
server/
├── index.js
└── data.json
src/
├── data/
│   └── recipes.json
├── hooks/
│   ├── useFavorites.js
│   └── useRecipes.js
├── pages/
│   ├── Home.jsx
│   ├── Home.module.css
│   ├── RecipeDetail.jsx
│   ├── RecipeDetail.module.css
│   ├── NotFound.jsx
│   ├── NotFound.module.css
│   ├── AddRecipePage.jsx
│   └── AddRecipePage.module.css
├── components/
│   ├── RecipeCard/
│   │   ├── RecipeCard.jsx
│   │   └── RecipeCard.module.css
│   ├── RecipeList/
│   │   ├── RecipeList.jsx
│   │   └── RecipeList.module.css
│   ├── SearchBar/
│   │   ├── SearchBar.jsx
│   │   └── SearchBar.module.css
│   ├── IngredientFilter/
│   │   ├── IngredientFilter.jsx
│   │   └── IngredientFilter.module.css
│   ├── FavoriteButton/
│   │   ├── FavoriteButton.jsx
│   │   └── FavoriteButton.module.css
│   └── AddRecipeForm/
│       ├── AddRecipeForm.jsx
│       └── AddRecipeForm.module.css
├── App.jsx
└── main.jsx
```

---

## Data — recipes.json

Generate a `recipes.json` file with at least 12 recipes. Each recipe must follow this shape exactly:

```json
[
  {
    "id": "1",
    "name": "Spaghetti Carbonara",
    "category": "Pasta",
    "ingredients": ["spaghetti", "eggs", "pancetta", "parmesan", "black pepper"],
    "steps": [
      "Boil spaghetti until al dente.",
      "Fry pancetta until crispy.",
      "Mix eggs and parmesan in a bowl.",
      "Combine hot pasta with pancetta, remove from heat, add egg mixture.",
      "Toss quickly and serve immediately."
    ],
    "duration": 25,
    "image": "https://placehold.co/400x300?text=Carbonara"
  }
]
```

Requirements for the dataset:
- At least 4 distinct categories across the 12 recipes
- At least 6 ingredients that appear in more than one recipe (to make ingredient filtering meaningful)
- Varied durations between 10 and 90 minutes

---

## Build order — block by block

---

### Block 1 — Project setup and data loading
*Concepts covered: async/await, array methods, components, JSX*

**What to build:**
- Initialize the Vite + React project
- Create `recipes.json` with the full dataset
- Create `App.jsx` that imports the JSON directly and passes it down as props
- Create a `RecipeList` component that receives the recipes array and renders a `RecipeCard` for each one using `.map()`
- Each `RecipeCard` displays: recipe name, category, duration, and image

**Constraints:**
- Import the JSON file directly — no fetch, no useEffect, no async logic at this stage
- Use `.map()` with a `key` prop on every list item — the `key` must be `recipe.id`, not the array index
- No state yet — this block is purely about components, props, and rendering a list

**RecipeCard must display:**
- Recipe image
- Recipe name
- Category badge
- Duration in minutes

---

### Block 2 — Reconciliation in practice
*Concepts covered: reconciliation, virtual DOM, the key prop*

**What to build:**
- Add a toggle button to `App.jsx` that reverses the order of the recipes array
- Observe how React updates only what changed in the DOM

**Constraints:**
- Implement the reverse using `[...recipes].reverse()` stored in state — do not mutate the original array
- First implement it without a `key` prop to see the reconciliation bug, then add `key={recipe.id}` to fix it
- Add a comment in the code explaining what the `key` prop does and why the index would be wrong here

---

### Block 3 — Search and filter
*Concepts covered: useState, controlled inputs, event handling, derived state*

**What to build:**
- `SearchBar` component — a controlled text input that filters recipes by name
- `IngredientFilter` component — a list of checkboxes, one per unique ingredient, that filters recipes to only those containing all selected ingredients
- Both filters must work simultaneously — search and ingredient filter compose together

**Constraints:**
- `searchText` and `selectedIngredients` live in `App.jsx` as state — do not put filter state inside the filter components
- The filtered recipe list is derived state — compute it directly during render from `recipes`, `searchText`, and `selectedIngredients`. Do not store the filtered list in state.
- `SearchBar` receives `value` and `onChange` as props — it is a fully controlled component
- `IngredientFilter` receives the list of all unique ingredients (derived from the full recipes array using `.map()` and a `Set`) and the current selected set as props
- Ingredient extraction must use this pattern:

```js
const allIngredients = [...new Set(recipes.flatMap(r => r.ingredients))].sort()
```

**Filter logic:**
- Name search: case-insensitive, matches anywhere in the name
- Ingredient filter: a recipe must contain every selected ingredient to appear (AND logic, not OR)

---

### Block 4 — Recipe detail page and routing
*Concepts covered: React Router, dynamic segments, useParams, useNavigate, Link*

**What to build:**
- Install and configure React Router v6
- Define two routes:
  - `/` — the home page with search, filter, and recipe list
  - `/recipe/:id` — the recipe detail page
- `RecipeCard` links to `/recipe/:id` on click
- `RecipeDetail` page reads the `id` from the URL, finds the matching recipe from the JSON, and displays the full recipe including steps and ingredients

**Router setup in main.jsx:**

```jsx
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
```

**Route setup in App.jsx:**

```jsx
import { Routes, Route } from 'react-router-dom'

<Routes>
  <Route path="/" element={<Home recipes={recipes} />} />
  <Route path="/recipe/:id" element={<RecipeDetail recipes={recipes} />} />
</Routes>
```

**RecipeDetail must:**
- Read the `id` param using `useParams()`
- Find the recipe with `recipes.find(r => r.id === id)`
- Display: image, name, category, duration, full ingredients list, numbered steps
- Include a back button using `useNavigate(-1)`
- Handle the case where no recipe matches the id — display a "Recipe not found" message

**Constraints:**
- `RecipeCard` must use `<Link>` from react-router-dom, not an `<a>` tag
- Do not fetch data in `RecipeDetail` — find the recipe from the props passed down from `App`

---

### Block 5 — Favorites with useRef and useMemo
*Concepts covered: useRef, useMemo, controlled forms*

**What to build:**
- A favorite toggle on each `RecipeCard` and on the `RecipeDetail` page
- Favorites are stored in `localStorage` and persist across page reloads
- A "Show favorites only" toggle on the home page that filters the list to favorited recipes only
- A search input on the `RecipeDetail` page that filters the steps list — use `useRef` to focus it automatically on mount

**useMemo for filtering:**

The combined filter (search + ingredients + favorites) must be memoized:

```js
const filtered = useMemo(() => {
  return recipes
    .filter(r => r.name.toLowerCase().includes(searchText.toLowerCase()))
    .filter(r => selectedIngredients.every(i => r.ingredients.includes(i)))
    .filter(r => showFavoritesOnly ? favorites.includes(r.id) : true)
}, [recipes, searchText, selectedIngredients, showFavoritesOnly, favorites])
```

**useRef for auto-focus:**

```js
const searchRef = useRef(null)
useEffect(() => {
  searchRef.current?.focus()
}, [])
```

**Constraints:**
- Favorites state is an array of recipe ids: `['1', '4', '7']`
- Initialize from localStorage using a safe parse, e.g. `JSON.parse(localStorage.getItem('favorites') ?? '[]')` (so a missing key does not pass `null` into `JSON.parse`)
- Persist to localStorage in a `useEffect` that runs whenever `favorites` changes
- `FavoriteButton` receives `isFavorite` (boolean) and `onToggle` (function) as props — it holds no state

---

### Block 6 — Custom hook and add recipe form
*Concepts covered: custom hooks, controlled forms, event handling*

**What to build:**
- Extract all favorites logic into a custom hook `useFavorites`
- A dedicated page (e.g. route `/add`) with a form to add a new recipe to the list — keep the home page focused on browsing and filtering

**useFavorites hook:**

```js
// src/hooks/useFavorites.js
import { useState, useEffect } from 'react'

export function useFavorites() {
  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem('favorites') ?? '[]')
  )

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(id) {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  function isFavorite(id) {
    return favorites.includes(id)
  }

  return { favorites, toggleFavorite, isFavorite }
}
```

**Add recipe form — requirements:**
- Fields: name (text), category (text), duration (number), ingredients (comma-separated text input), steps (textarea, one step per line)
- All fields are controlled inputs — each has its own state value and onChange handler
- On submit: parse ingredients by splitting on comma and trimming whitespace, parse steps by splitting on newline, generate a new id using `Date.now().toString()`, add a placeholder image URL, prepend the new recipe to the recipes array in state
- Validate that name and at least one ingredient are filled before submitting — show an inline error message if not
- Reset the form to empty after a successful submission
- The form must use a `<form>` element with an `onSubmit` handler that calls `event.preventDefault()`

---

### Block 7 — Express API and `data.json`
*Concepts covered: HTTP APIs, JSON persistence, `fetch`, dev proxy*

**What to build:**
- A small **Express** server that reads and writes **`server/data.json`** (same recipe shape as `recipes.json`)
- **GET `/api/recipes`** — return all recipes
- **GET `/api/recipes/:id`** — return one recipe by `id`, or **404** JSON if missing
- **POST `/api/recipes`** — create a recipe (validate at least `name` and non-empty `ingredients` array), assign a new `id`, **prepend** to the stored list, persist to disk, respond with **201** and the created object
- **Vite dev proxy** — forward `/api` to the Express port so the React app can use `fetch('/api/...')` without CORS issues during development
- A **`useRecipes`** hook in the client can wrap all recipe HTTP calls (`GET` all, `GET` one, `POST` create) so `App` stays thin

**How to run:**
- API only: `npm run server` (default port **3001**)
- Front-end + API together: `npm run dev:all`
- Front-end alone still uses `npm run dev` — you must run the server separately or loading recipes will fail (the app shows a retry screen)

**Constraints:**
- Do not put API route handlers inside the Vite/React bundle — keep them in **`server/index.js`**
- Persist changes with **`fs`** (e.g. `fs.promises.readFile` / `writeFile`) so reloads keep new recipes

---

## Code style rules

- One component per file — no exceptions
- One CSS Module per component — same name as the component file
- No inline styles
- No global CSS except for a minimal reset in `index.css` (box-sizing, margin, font-family)
- Props must be destructured in the function signature
- No prop-types library — rely on clear naming and comments where needed
- State that is only used in one component lives in that component — do not hoist state unless it is needed by a sibling or parent
- Derived data is always computed during render — never stored in state

---

## What each block proves

| Block | React concept demonstrated |
|---|---|
| 1 | Components, JSX compilation, props, array rendering with .map() |
| 2 | Reconciliation, the key prop, why index keys break diffing |
| 3 | useState, controlled inputs, event handling, derived state vs stored state |
| 4 | React Router v6, dynamic segments, useParams, useNavigate, Link |
| 5 | useRef for DOM access, useMemo for memoized filtering, useEffect for persistence |
| 6 | Custom hooks as logic extraction, controlled forms end-to-end |
| 7 | Express REST API, JSON file persistence, fetch + Vite proxy |
