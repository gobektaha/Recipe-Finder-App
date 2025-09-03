import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Card, CardContent, Typography, Grid } from "@mui/material";

const RecipeDetail = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    const fetchMeal = async () => {
      const { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      setMeal(data.meals[0]);
    };
    fetchMeal();
  }, [id]);

  if (!meal) return <p>Loading...</p>;

  // Malzemeleri al
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }

  // Yapılış adımlarını al
  const steps = meal.strInstructions
    ? meal.strInstructions.split("\n").filter((step) => step.trim() !== "")
    : [];

  return (
    <div style={{ padding: "2rem" }}>
      <Typography variant="h4" gutterBottom>
        {meal.strMeal}
      </Typography>

      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        style={{ width: "25%", borderRadius: "8px", marginBottom: "1rem" }}
      />

      {/* Malzemeler */}
      <Typography variant="h5" gutterBottom>
        Materials
      </Typography>
      <Grid container spacing={2}>
        {ingredients.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card>
              <CardContent>
                <Typography>{item}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Yapılış Adımları */}
      <Typography variant="h5" gutterBottom style={{ marginTop: "2rem" }}>
        Construction
      </Typography>
      <Grid container spacing={2}>
        {steps.map((step, index) => (
          <Grid item xs={12} key={index}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1">Step {index + 1}</Typography>
                <Typography>{step}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* YouTube Videosu */}
      {meal.strYoutube && (
        <div style={{ marginTop: "2rem" }}>
          <Typography variant="h5" gutterBottom>
            Preparation Video
          </Typography>
          <iframe
            width="560"
            height="315"
            src={`https://www.youtube.com/embed/${meal.strYoutube.split("v=")[1]}`}
            title={meal.strMeal}
            frameBorder="0"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
};

export default RecipeDetail;
