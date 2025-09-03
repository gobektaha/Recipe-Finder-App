import React from "react";
import { Button, ButtonGroup } from "@mui/material";

const categories= ["Beef","Chicken","Dessert","Vegan","Seafood"]

const CategoryFilter= ({onSelectedCategory}) => {
    return (
        <ButtonGroup
            variant="outlined"
            style={{marginLeft:"1rem"}}
        >
        {categories.map((cat)=>(
            <Button key={cat} onClick={() => onSelectedCategory(cat)}>
                {cat}
            </Button>
        ))}    
        </ButtonGroup>
    )
}

export default CategoryFilter
