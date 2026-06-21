const searchBtn = document.getElementById("searchBtn");
const ingredientInput = document.getElementById("ingredientInput");
const recipeContainer = document.getElementById("recipeContainer");

searchBtn.addEventListener("click", searchRecipes);

async function searchRecipes() {

  const ingredient = ingredientInput.value.trim();

  if (ingredient === "") {
    alert("Please enter an ingredient");
    return;
  }

  recipeContainer.innerHTML = "<p>Loading...</p>";

  try {

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
    );

    const data = await response.json();

    if (data.meals === null) {
      recipeContainer.innerHTML = `
        <p class="no-result">
          No recipes found 😔
        </p>
      `;
      return;
    }

    displayRecipes(data.meals);

  } catch (error) {

    recipeContainer.innerHTML = `
      <p class="no-result">
        Something went wrong!
      </p>
    `;

    console.log(error);
  }
}

function displayRecipes(recipes) {

  recipeContainer.innerHTML = "";

  recipes.forEach(recipe => {

    recipeContainer.innerHTML += `
      <div class="recipe-card">
        <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">

        <div class="recipe-info">
          <h3>${recipe.strMeal}</h3>

          <a href="https://www.themealdb.com/meal/${recipe.idMeal}" target="_blank">
            <button>View Recipe</button>
          </a>
        </div>
      </div>
    `;
  });
}