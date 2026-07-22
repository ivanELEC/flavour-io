export function getRecipesFromMealDbKeys(mealDbKeys: Array<string>): Promise<JSON> {
  const ingredientKeys = mealDbKeys.join(",")
  const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientKeys}`
  console.log(url)
  return fetch(url)
          .then(response => response.json())
          .then(data => {
              console.log(data)
              return data.meals as JSON
            }
          )
}
