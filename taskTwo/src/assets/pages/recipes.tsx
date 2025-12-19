import { useQuery } from "@tanstack/react-query";
import { fetchRecipes } from "../api/recipes";

function Recipes() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["recipes"],
    queryFn: fetchRecipes,
  });

  if (isLoading) return <p>Loading recipes...</p>;
  if (isError) return <p>Error: {(error as Error).message}</p>;

  return (
    <div>
      <h1>Recipes</h1>

      {data?.recipes.map(recipe => (
        <div key={recipe.id}>
          <h3>{recipe.name}</h3>
          <p>Cuisine: {recipe.cuisine}</p>
          <p>Difficulty: {recipe.difficulty}</p>
          <p>Prep Time: {recipe.prepTimeMinutes} mins</p>
          <p>Cook Time: {recipe.cookTimeMinutes} mins</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Recipes;
