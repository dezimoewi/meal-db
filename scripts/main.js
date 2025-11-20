const searchMeal = async (e) => {
  e.preventDefault();

  const input = document.querySelector('#searchInput');
  const title = document.querySelector('#title');
  const info = document.querySelector('#info');
  const img = document.querySelector('#img');
  const ingredientsList = document.querySelector('#ingredientslist');

  const showMealInfo = (meal) => {
    const { strMeal, strMealThumb, strInstructions } = meal;

    // Set meal data
    title.textContent = strMeal;
    img.style.backgroundImage = `url(${strMealThumb})`;
    info.textContent = strInstructions;

    // Clear previous ingredients
    ingredientslist.innerHTML = "";

    // Add ingredients
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      // const measure = meal[`strMeasure${i}`];

      if (ingredient && ingredient.trim() !== "") {
        const li = document.createElement("li");
        li.classList.add("ing");
        li.textContent = `${ingredient} `;
        ingredientsList.appendChild(li);
      } else {
        break;
      }
    }
  };

  const fetchMealData = async (val) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${val}`
    );
    const { meals } = await res.json();
    return meals;
  };

  const val = input.value.trim();

  if (val) {
    const meals = await fetchMealData(val);

    if (!meals) {
      alert("Meal not found");
      return;
    }

    meals.forEach(showMealInfo);
  } else {
    alert("Please enter a meal name");
  }
};

document.querySelector("form").addEventListener("submit", searchMeal);
