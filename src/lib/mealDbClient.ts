const apiKey = import.meta.env.VITE_MEAL_DB_API_KEY || '1'
const maxRetries = 25

export function getRecipesFromMealDbKeys(mealDbKeys: Array<string>): Promise<JSON> {
  const ingredientKeys = mealDbKeys.join(",")
  const url = `${baseUrl('v2')}/filter.php?i=${ingredientKeys}`
  console.log(url)
  return retryFetch(url, maxRetries)
}

function baseUrl(version: string): string {
  return `https://www.themealdb.com/api/json/${version}/${apiKey}`
}

function retryFetch(url: string, retries: number, delay: number = 200): Promise<JSON> {
  return fetch(url).then(response => response.json()).then(data => {
    const meals = data.meals;
    if (meals === null && retries > 0) {
      return new Promise(
        (resolve) => setTimeout(resolve, delay))
                      .then(() => retryFetch(url, retries - 1, delay))
    }
    return meals;
  });
}
