/* =========================
   PRODUCT DATA
========================= */

const products = [

    {
        id: 1,
        name: "Modern Velvet Sofa",
        category: "sofa",
        price: 450000,
        rating: 5,
        badge: "BEST SELLER",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 2,
        name: "Luxury Lounge Chair",
        category: "chair",
        price: 185000,
        rating: 5,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 3,
        name: "Oak Dining Table",
        category: "table",
        price: 320000,
        rating: 4,
        badge: "",
        image: "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 4,
        name: "Premium King Bed",
        category: "bed",
        price: 550000,
        rating: 5,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 5,
        name: "Minimalist Armchair",
        category: "chair",
        price: 145000,
        rating: 4,
        badge: "",
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 6,
        name: "Modern Coffee Table",
        category: "table",
        price: 125000,
        rating: 5,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 7,
        name: "Classic Three Seater",
        category: "sofa",
        price: 390000,
        rating: 5,
        badge: "",
        image: "https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 8,
        name: "Modern Bedroom Set",
        category: "bed",
        price: 750000,
        rating: 5,
        badge: "PREMIUM",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
    }

];


/* =========================
   VARIABLES
========================= */

let cart = [];

const productGrid =
    document.getElementById("productGrid");

const cartCount =
    document.getElementById("cartCount");

const cartItems =
    document.getElementById("cartItems");

const cartTotal =
    document.getElementById("cartTotal");


/* =========================
   FORMAT PRICE
========================= */

function formatPrice(price) {

    return new Intl.NumberFormat("en-NG", {

        style: "currency",

        currency: "NGN",

        maximumFractionDigits: 0

    }).format(price);

}


/* =========================
   DISPLAY PRODUCTS
========================= */

function displayProducts(items) {

    productGrid.innerHTML = "";


    if (items.length === 0) {

        productGrid.innerHTML = `
            <p class="no-products">
                No products found.
            </p>
        `;

        return;
    }


    items.forEach(product => {

        const card =
            document.createElement("article");

        card.classList.add("product-card");


        const stars =
            "★".repeat(product.rating) +
            "☆".repeat(5 - product.rating);


        card.innerHTML = `

            <div class="product-image">

                ${
                    product.badge
                    ?
                    `<span class="product-badge">
                        ${product.badge}
                    </span>`
                    :
                    ""
                }

                <button
                    class="wishlist"
                    data-id="${product.id}"
                >
                    <i class="fa-regular fa-heart"></i>
                </button>

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

            </div>


            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>
                    ${product.name}
                </h3>

                <div class="rating">
                    ${stars}
                </div>


                <div class="product-bottom">

                    <span class="price">
                        ${formatPrice(product.price)}
                    </span>

                    <button
                        class="add-cart"
                        data-id="${product.id}"
                        title="Add to cart"
                    >
                        <i class="fa-solid fa-plus"></i>
                    </button>

                </div>

            </div>

        `;


        productGrid.appendChild(card);

    });

}


/* =========================
   INITIAL PRODUCTS
========================= */

displayProducts(products);


/* =========================
   FILTER PRODUCTS
========================= */

const filterButtons =
    document.querySelectorAll(".filter");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );


        button.classList.add("active");


        const category =
            button.dataset.category;


        if (category === "all") {

            displayProducts(products);

        } else {

            const filtered =
                products.filter(
                    product =>
                        product.category === category
                );

            displayProducts(filtered);

        }

    });

});


/* =========================
   ADD TO CART
========================= */

productGrid.addEventListener("click", event => {

    const button =
        event.target.closest(".add-cart");


    if (!button) return;


    const productId =
        Number(button.dataset.id);


    addToCart(productId);

});


function addToCart(productId) {

    const existing =
        cart.find(item => item.id === productId);


    if (existing) {

        existing.quantity++;

    } else {

        const product =
            products.find(
                product => product.id === productId
            );


        cart.push({

            ...product,

            quantity: 1

        });

    }


    updateCart();


    openCart();

}


/* =========================
   UPDATE CART
========================= */

function updateCart() {

    cartCount.textContent =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    renderCart();

}


function renderCart() {

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add furniture to your cart.
                </p>

            </div>

        `;

        cartTotal.textContent = "₦0";

        return;
    }


    cartItems.innerHTML = "";


    cart.forEach(item => {

        const cartItem =
            document.createElement("div");


        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >


            <div class="cart-item-info">

                <h4>
                    ${item.name}
                </h4>

                <p>
                    ${formatPrice(item.price)}
                </p>


                <div class="quantity">

                    <button
                        class="decrease"
                        data-id="${item.id}"
                    >
                        -
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        class="increase"
                        data-id="${item.id}"
                    >
                        +
                    </button>

                </div>

            </div>


            <button
                class="remove-item"
                data-id="${item.id}"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        `;


        cartItems.appendChild(cartItem);

    });


    const total =
        cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );


    cartTotal.textContent =
        formatPrice(total);

}


/* =========================
   CART CONTROLS
========================= */

cartItems.addEventListener("click", event => {

    const button =
        event.target.closest("button");


    if (!button) return;


    const productId =
        Number(button.dataset.id);


    const item =
        cart.find(
            item => item.id === productId
        );


    if (!item) return;


    if (button.classList.contains("increase")) {

        item.quantity++;

    }


    if (button.classList.contains("decrease")) {

        item.quantity--;

        if (item.quantity <= 0) {

            cart =
                cart.filter(
                    item => item.id !== productId
                );

        }

    }


    if (button.classList.contains("remove-item")) {

        cart =
            cart.filter(
                item => item.id !== productId
            );

    }


    updateCart();

});


/* =========================
   CART OPEN / CLOSE
========================= */

const cartBtn =
    document.getElementById("cartBtn");

const cartSidebar =
    document.getElementById("cartSidebar");

const closeCart =
    document.getElementById("closeCart");

const overlay =
    document.getElementById("overlay");


function openCart() {

    cartSidebar.classList.add("active");

    overlay.classList.add("active");

}


function closeCartSidebar() {

    cartSidebar.classList.remove("active");

    overlay.classList.remove("active");

}


cartBtn.addEventListener(
    "click",
    openCart
);


closeCart.addEventListener(
    "click",
    closeCartSidebar
);


overlay.addEventListener(
    "click",
    closeCartSidebar
);


/* =========================
   WISHLIST
========================= */

productGrid.addEventListener("click", event => {

    const button =
        event.target.closest(".wishlist");


    if (!button) return;


    button.classList.toggle("active");


    const icon =
        button.querySelector("i");


    icon.classList.toggle(
        "fa-regular"
    );


    icon.classList.toggle(
        "fa-solid"
    );

});


/* =========================
   MOBILE MENU
========================= */

const menuBtn =
    document.getElementById("menuBtn");

const navbar =
    document.getElementById("navbar");


menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");


    const icon =
        menuBtn.querySelector("i");


    icon.classList.toggle(
        "fa-bars"
    );


    icon.classList.toggle(
        "fa-xmark"
    );

});


/* Close mobile menu */

document.querySelectorAll(".navbar a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");

        });

    });


/* =========================
   SEARCH
========================= */

const searchBtn =
    document.getElementById("searchBtn");

const searchBox =
    document.getElementById("searchBox");

const closeSearch =
    document.getElementById("closeSearch");

const searchInput =
    document.getElementById("searchInput");


searchBtn.addEventListener("click", () => {

    searchBox.classList.add("active");

    searchInput.focus();

});


closeSearch.addEventListener("click", () => {

    searchBox.classList.remove("active");

});


searchInput.addEventListener("input", () => {

    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();


    const filtered =
        products.filter(product =>

            product.name
                .toLowerCase()
                .includes(searchTerm)

            ||

            product.category
                .toLowerCase()
                .includes(searchTerm)

        );


    displayProducts(filtered);

});


/* =========================
   DARK MODE
========================= */

const themeBtn =
    document.getElementById("themeBtn");


themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");


    const icon =
        themeBtn.querySelector("i");


    icon.classList.toggle(
        "fa-moon"
    );


    icon.classList.toggle(
        "fa-sun"
    );

});


/* =========================
   NEWSLETTER
========================= */

const newsletterForm =
    document.getElementById(
        "newsletterForm"
    );


newsletterForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        alert(
            "Thank you for subscribing to CubicA Global!"
        );

        newsletterForm.reset();

    }
);


/* =========================
   CONTACT FORM
========================= */

const contactForm =
    document.getElementById(
        "contactForm"
    );


contactForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        alert(
            "Thank you! Your message has been received."
        );


        contactForm.reset();

    }
);


/* =========================
   CHECKOUT
========================= */

const checkoutBtn =
    document.getElementById(
        "checkoutBtn"
    );


checkoutBtn.addEventListener(
    "click",
    () => {

        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;

        }


        alert(
            "Checkout system coming next!"
        );

    }
);


/* =========================
   INITIALIZE
========================= */

updateCart();