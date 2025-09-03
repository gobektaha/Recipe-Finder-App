import React, { useState } from "react";
import axios from "axios";
import { Grid, TextField, Button} from "@mui/material";
import RecipeCard from "./components/RecipeCard";
import useLocalStorage from "./hooks/useLocalStorage";
import { useNavigate } from "react-router-dom";
import RandomButton from "./components/RandomButton"; // ✅ doğru
import CategoryFilter from "./components/CategoryFilter";



function App() {
  const [query, setQuery] = useState(""); // Arama kutusuna yazılan kelime
  const [meals, setMeals] = useState([]); // API'dan gelen yemek verisi
  const [favorites, setFavorites] = useLocalStorage("favorites", []);
  const navigate = useNavigate(); 


  const handleCategory = async (category) =>{
    try {
   
      const {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
      setMeals(data.meals || []);
    } 
    catch (error) {
      console.error(error)  
    }
  }

  
  const handleRandomMeal = (meal) => {
    setMeals([meal]);
  };

  // Arama butonuna basıldığında çalışan fonksiyon
  const handleSearch = async () => {
    try {
      const { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      setMeals(data.meals || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDetail = (meal) => {
    console.log("Detay tıklandı:", meal.strMeal);
  };

  
  const handleFavorite = (meal) => {
    const exists = favorites.find(f => f.idMeal === meal.idMeal);
    if (!exists) {//favoriye ekle
      setFavorites([...favorites, meal]);
    }
    else {  //ekliyse çıkar
      setFavorites(favorites.filter(f => f.idMeal !== meal.idMeal));
    }
  };;

  return (
  <div style={{
    padding: "2rem",
    backgroundImage: "url('../public/yemek.jpg')",
    backgroundSize: "cover",
    minHeight: "100vh"
  }}>
    <h1 style={{textAlign:"center"}}>Recipe Finder App</h1>
   
    <CategoryFilter onSelectedCategory={handleCategory} />
   
   
    <div style={{ padding: "2rem" }}>
      <TextField
        label="Recipe Search.."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Button
        onClick={handleSearch}
        variant="contained"
        style={{ marginLeft: "1rem" }}
      >
        Search
      </Button>

      <Button
        onClick={() => navigate("/favorites")}
        variant="outlined"
        style={{ marginLeft: "1rem" }}
      >
        My Favorites
      </Button>

      <RandomButton onRandomMeal={handleRandomMeal} />

      

      <Grid container spacing={2} style={{ marginTop: "2rem" }}>
        {meals.map((meal) => (
          <Grid item xs={12} sm={6} md={4} key={meal.idMeal}>
            <RecipeCard
              meal={meal}
              onDetail={handleDetail}
              onFavorite={handleFavorite}
              favorites={favorites} 
            />
          </Grid>
        ))}
      </Grid>
    </div>  
  </div>
  );
}

export default App;
