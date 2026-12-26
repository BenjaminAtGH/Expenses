const categorySelect = document.getElementById("category");

async function loadCategories() {
    try {
        const response = await fetch("http://localhost:3000/api/categories");
        const categories = await response.json();

        categories.forEach(category => {
            const option = document.createElement("option");

            option.value = category.id;                  // value yang dikirim
            option.textContent = category.category_name; // yang ditampilkan

            categorySelect.appendChild(option);
        });

    } catch (error) {
        console.error("Failed to load categories:", error);
    }
}

loadCategories();