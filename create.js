const api = "https://fakestoreapi.com/products";
const form = document.getElementById("createForm");
const btn = document.getElementById("createBtn");

let editingProduct = JSON.parse(localStorage.getItem("editProduct"));
if (editingProduct) {
    title.value = editingProduct.title;
    price.value = editingProduct.price;
    category.value = editingProduct.category;
    description.value = editingProduct.description;
    image.value = editingProduct.image;
    btn.innerText = "Update Product";
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const product = {
        title: title.value,
        price: price.value,
        category: category.value,
        description: description.value,
        image: image.value
    };

    if (!editingProduct) {
        await fetch(api, { method: "POST", body: JSON.stringify(product) });
    } else {
        await fetch(`${api}/${editingProduct.id}`, {
            method: "PUT",
            body: JSON.stringify(product)
        });
        localStorage.removeItem("editProduct");
    }

    window.location.href = "index.html";
});
