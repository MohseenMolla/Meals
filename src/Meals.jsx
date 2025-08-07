import { useState, useEffect } from 'react';
import axios from 'axios';

const Meals = () => {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    axios
      .get('https://www.themealdb.com/api/json/v1/1/search.php?s')
      .then((res) => {
        console.log(res.data.meals);
        setMeals(res.data.meals);
      });
  }, []);

  return (
    <div className='container'>
      {meals.map((meal) => (
        <div className='meal' key={meal.idMeal}>
          <img src={meal.strMealThumb} alt={meal.strMeal} />
          <h3>{meal.strMeal}</h3>
          <p>{meal.strArea}</p>
          <p>{meal.strCategory}</p>
        </div>
      ))}
    </div>
  );
};

export default Meals;
