import React from "react";
import { Button } from "@mui/material";
import axios from "axios";

const RandomButton = ({onRandomMeal}) => {
    
    const handleRandom = async ()=>{
        try {
            const {data} =await axios.get("https://www.themealdb.com/api/json/v1/1/random.php")
            onRandomMeal(data.meals[0]);
  
        } 
        catch (error) {
            console.error(error);
        }
    };

 return (
    <Button
      variant="contained"
      color="primary"
      onClick={handleRandom}
      style={{ marginLeft: "1rem" }}
    >
      Random Recipe
    </Button>
  );
}

export default RandomButton
