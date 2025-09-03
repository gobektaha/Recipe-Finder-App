import React from "react";
import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";



const RecipeCard = ({meal,onDetail,onFavorite ,favorites}) => {
    const navigate = useNavigate();


  return (
    <Card>
        
        <CardMedia
            component = "img"
            height = "140"
            image = {meal.strMealThumb}
            alt = {meal.strMeal}
        />

        <CardContent>
            
            <Typography variant="h6"> {meal.strMeal} </Typography>
            
            <Button 
                onClick ={() =>navigate(`/recipe/${meal.idMeal}`)}
                variant ="outlined"
                style={{marginRight:"0.5rem"}}
            >
                Detail
            </Button>
            
            <Button 
                onClick ={()=> onFavorite(meal)} 
                variant = "contained" 
                color ={favorites.find(f => f.idMeal === meal.idMeal) ? "error" : "secondary"}
                
            >
                  {favorites.find(f => f.idMeal === meal.idMeal) ? "Favorited" : "Favorite"}

            </Button>

        </CardContent>

    </Card>
  );
};

export default RecipeCard
