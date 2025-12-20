import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchRecipes } from "../api/recipes";

function Recipes() {
  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 6;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["recipes"],
    queryFn: fetchRecipes,
  });

  if (isLoading) return <p>Loading recipes...</p>;
  if (isError) return <p>Error: {(error as Error).message}</p>;

  // Calculate pagination
  const totalRecipes = data?.recipes.length || 0;
  const totalPages = Math.ceil(totalRecipes / recipesPerPage);
  const startIndex = (currentPage - 1) * recipesPerPage;
  const endIndex = startIndex + recipesPerPage;
  const currentRecipes = data?.recipes.slice(startIndex, endIndex) || [];

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  return (
    <div>
      <h1>Recipes</h1>

      <div style={{ 
        display: "flex", 
        flexWrap: "wrap", 
        gap: "20px",
        marginBottom: "20px"
      }}>
        {currentRecipes.map(recipe => (
          <div 
            key={recipe.id}
            style={{
              flex: "1 1 calc(33.333% - 20px)",
              minWidth: "250px",
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "8px"
            }}
          >
            <h3>{recipe.name}</h3>
            <p>Cuisine: {recipe.cuisine}</p>
            <p>Difficulty: {recipe.difficulty}</p>
            <p>Prep Time: {recipe.prepTimeMinutes} mins</p>
            <p>Cook Time: {recipe.cookTimeMinutes} mins</p>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div style={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
        <button 
          onClick={handlePrevPage} 
          disabled={currentPage === 1}
          style={{ padding: "8px 16px" }}
        >
          Previous
        </button>
        
        <span>
          Page {currentPage} of {totalPages}
        </span>
        
        <button 
          onClick={handleNextPage} 
          disabled={currentPage === totalPages}
          style={{ padding: "8px 16px" }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Recipes;