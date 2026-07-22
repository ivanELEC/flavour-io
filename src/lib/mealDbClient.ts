const apiKey = import.meta.env.VITE_MEAL_DB_API_KEY || '1'
const maxRetries = 15

export function getRecipesFromMealDbKeys(mealDbKeys: Array<string>): Promise<JSON> {
  const ingredientKeys = mealDbKeys.join(",")
  const url = `${baseUrl('v2')}/filter.php?i=${ingredientKeys}`
  console.log(url)
  return retryFetch(url, maxRetries)
}

function baseUrl(version: string): string {
  return `https://www.themealdb.com/api/json/${version}/${apiKey}`
}

function retryFetch(url: string, retries: number): Promise<JSON> {
  return fetch(url).then(response => response.json()).then(data => {
    const meals = data.meals;
    if (meals === null && retries > 0) {
      return retryFetch(url, retries - 1);
    }
    return meals;
  });
}
