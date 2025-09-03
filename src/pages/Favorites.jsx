import React, { useState } from "react";
import { Grid, Card, CardContent, CardMedia, Typography, TextField,Button } from "@mui/material";
import useLocalStorage from "../hooks/useLocalStorage";
import { useNavigate } from "react-router-dom";

const Favorites = () => {
    const navigate = useNavigate();
    const [favorites,setFavorites] = useLocalStorage("favorites",[]);
    const [notes, setNotes] = useLocalStorage("notes", {});

    const handleNoteChange = (id,value) =>{
        setNotes({...notes, [id]:value })
    };

    
    const handleFavorite = (meal) => {
        const exists = favorites.find(f => f.idMeal === meal.idMeal);
        if (!exists) {
          setFavorites([...favorites, meal]); // ekle
        } else {
          setFavorites(favorites.filter(f => f.idMeal !== meal.idMeal)); // çıkar
        }
      };  
    


  return (
    <div style = {{padding: "2rem" }}>
        <Typography variant="h4" gutterBottom>My Favorites</Typography>
        <Grid container spacing={2}>
        {favorites.map((meal)=>(
            <Grid item xs={12} sm={6} md={4} key={meal.idMeal}>
                
                <Card>
                    <CardMedia
                        component="img"
                        height="140"
                        image={meal.strMealThumb}
                        alt={meal.strMeal}     
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/recipe/${meal.idMeal}`)}               
                    />
                    <CardContent>
                        
                        <Typography
                            variant ="h6"
                            style={{ cursor: "pointer" }}
                            onClick={() => navigate(`/recipe/${meal.idMeal}`)}        
                        >
                            {meal.strMeal}
                        </Typography>
                        
                        <TextField
                        label="Not Ekle"
                        fullWidth
                        value={notes[meal.idMeal] || "" }
                        onChange = {(e)=> handleNoteChange(meal.idMeal,e.target.value)}
                        />
                        <Button
                            variant ="contained"
                            color="error"
                            style={{marginTop:"0.5rem"}}
                            onClick={()=> {
                                const updatedFavorites = favorites.filter(f => f.idMeal !== meal.idMeal);
                                setFavorites(updatedFavorites);
                            }}
                        >
                            Sil
                        </Button>
                        <Button
                            variant="contained"
                            style={{ marginTop: "0.5rem" }}
                            onClick={() => {
                            setNotes({ ...notes, [meal.idMeal]: tempNotes }); // kalıcı kaydet
                            }}
                        >
                            Kaydet
                        </Button>

                    </CardContent>
                </Card>
            </Grid>
        ))}
        </Grid>
    </div>
  );
};

export default Favorites
