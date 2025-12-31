const api = "https://fakestoreapi.com/products";
const productList = document.getElementById("productList");
const loading = document.getElementById("loading");
const errorText = document.getElementById("error");
const search = document.getElementById("search");

let editId = null;

// Fetch + Display products
async function getProducts() {
    try {
        loading.classList.remove("hide");
        const res = await fetch(api);
        const data = await res.json();
        displayProducts(data);
        loading.classList.add("hide");
    } catch {
        loading.classList.add("hide");
        errorText.classList.remove("hide");
        errorText.innerText = "Failed to load products!";
    }
}

// Show products on UI
function displayProducts(products) {
    productList.innerHTML = "";
    products.forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${p.image}">
            <h3>${p.title}</h3>
            <p><b>₹${p.price}</b></p>
            <p>${p.category}</p>
            <div class="btn-container">
                <button class="edit-btn" onclick="editProduct(${p.id})">Edit</button>
                <button class="delete-btn" onclick="deleteProduct(${p.id}, this)">Delete</button>
            </div>
        `;
        productList.appendChild(card);
    });
}

// Edit
async function editProduct(id) {
    const res = await fetch(`${api}/${id}`);
    const data = await res.json();

    localStorage.setItem("editProduct", JSON.stringify(data));
    window.location.href = "create.html";
}

// Delete
async function deleteProduct(id, button) {
    await fetch(`${api}/${id}`, { method: "DELETE" });
    button.parentElement.parentElement.remove();
}

// Search
search.addEventListener("input", async () => {
    const res = await fetch(api);
    const data = await res.json();
    const filtered = data.filter(p =>
        p.title.toLowerCase().includes(search.value.toLowerCase())
    );
    displayProducts(filtered);
});

getProducts();
