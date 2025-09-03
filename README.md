# Recipe Finder App 🍝

Discover, search, and save your favorite meals with this modern React application!  

Explore recipes with search, random meals, category filters, detailed instructions, and YouTube videos. Favorites are saved in your browser using LocalStorage.

---

## Features

- **Search meals** by name using TheMealDB API  
- **Random recipe** button to discover new meals  
- **Category filter** for Beef, Chicken, Dessert, Vegan, Seafood, etc.  
- **Favorites**: add/remove meals to a personal list stored in LocalStorage  
- **Recipe details**: ingredients, step-by-step instructions, and YouTube video (if available)  
- **Responsive & modern UI** using Material-UI  


---

## Project Structure

/src
├─ components/
│ ├─ RecipeCard.jsx → Single meal card with details & favorite button
│ ├─ RandomButton.jsx → Random recipe button
│ ├─ CategoryFilter.jsx → Category filter buttons
│ └─ FavoritesList.jsx → Favorite meals list
├─ pages/
│ ├─ Favorites.jsx → Favorites page using FavoritesList
│ └─ RecipeDetail.jsx → Detailed meal page (ingredients, steps, video)
└─ hooks/
└─ useLocalStorage.jsx → Custom hook to manage favorites in LocalStorage
