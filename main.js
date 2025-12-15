let container = document.getElementById("products");
let favCountEl = document.getElementById("fav-count");
let favBtnHeader = document.getElementById("fav-btn");
let favsidebar = document.querySelector("#fav-sidebar");
let container_heart = document.querySelector("#fav-sidebar .container");
let close = favsidebar.querySelector(".close");
let products = [];

// 🧠 المفضلة من LocalStorage
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
favCountEl.textContent = favorites.length;

// 🔄 جلب المنتجات
fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        products = data;
        renderProducts(products);
    });

// 🧩 دالة رسم المنتجات
function renderProducts(productsList) {
    container.innerHTML = "";
    productsList.forEach(product => {
        let card = document.createElement("div");
        card.className = "product";

        let isFav = favorites.includes(product.id);

        card.innerHTML = `
            <img src="${product.image}" class="product-image" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.price} $</p>
            <div class="buttons">
                <button class="heart ${isFav ? "active" : ""}">
                    <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>
                <button class="basket">Add To Cart</button>
            </div>
        `;
        container.appendChild(card);

        let heartBtn = card.querySelector(".heart");
        let icon = heartBtn.querySelector("i");

        heartBtn.addEventListener("click", () => {
            if (favorites.includes(product.id)) {
                favorites = favorites.filter(id => id !== product.id);
                heartBtn.classList.remove("active");
                icon.className = "fa-regular fa-heart";
            } else {
                favorites.push(product.id);
                heartBtn.classList.add("active");
                icon.className = "fa-solid fa-heart";
            }
            favCountEl.textContent = favorites.length;
            localStorage.setItem("favorites", JSON.stringify(favorites));
        });
    });
}

// ❤️ فتح المفضلة sidebar
favBtnHeader.addEventListener("click", () => {
    favsidebar.classList.add("open");
    container_heart.innerHTML = "";
    favorites.forEach(favId => {
        let prod = products.find(p => p.id === Number(favId));
        if (prod) {
            let card = document.createElement("div");
            card.className = "product";
            card.innerHTML = `
                <img src="${prod.image}" alt="${prod.title}">
                <h3>${prod.title}</h3>
                <p>${prod.price} $</p>
            `;
            container_heart.appendChild(card);
        }
    });
});

// ❌ غلق sidebar
close.addEventListener("click", () => {
    favsidebar.classList.remove("open");
});
