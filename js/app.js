const displayProduct = (products) => {
  const productContaine = document.getElementById("product-container");
  productContaine.innerHTML = "";

  products.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("col-md-4", "mb-3");
    div.innerHTML = `
        <div class="card">
          <img class="card-img-top" src="${product.strMealThumb}" />
          <div class="card-body">
            <h5 class="card-title">${product.strMeal}</h5>
          </div>
        </div>
        `;

    productContaine.appendChild(div);
  });
};

const handleSearch = (e) => {
  e.preventDefault();
  const searchInput = document.getElementById("searchInput");
  const searchTerm = searchInput.value.trim();
  
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.meals) {
        displayProduct(data.meals);
      } else {
        document.getElementById("product-container").innerHTML = "<h1>No meals found</h1>";
      }
    });
};

const searchForm = document.getElementById("searchForm");
if (searchForm) {
  searchForm.addEventListener("submit", handleSearch);
}