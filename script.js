
    const products = [
        { id: 1, name: "Premium Fountain Pen", price: 1200, img: "https://tse2.mm.bing.net/th/id/OIP.3GBvmxoX_bhACSe2sVPYYQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
        { id: 2, name: "A5 Hardcover Journal", price: 850, img: "https://tse3.mm.bing.net/th/id/OIP.Xz6GcajkIwK9G70w4don-QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
        { id: 3, name: "Mathematical Set", price: 450, img: "https://m.media-amazon.com/images/I/81qRZiRnltL.jpg" },
        { id: 4, name: "Highlighter Pack (6 Colors)", price: 600, img: "https://microless.com/cdn/products/850b2cc62562dbc30bb75699f5c99dd4-hi.jpg" },
        { id: 5, name: "Sticky Notes Cube", price: 300, img: "https://tse4.mm.bing.net/th/id/OIP.uqC9Msx2MgPnIHOC50501QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
        { id: 6, name: "Executive Desk Organizer", price: 2500, img: "https://cdna.4imprint.com/prod/extras/143871/510756/700/2.jpg" }
    ];

    let cartCount = 0;

    function displayProducts() {
        const list = document.getElementById('product-list');
        list.innerHTML = products.map(product => `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <div class="price">Ksh ${product.price.toLocaleString()}</div>
                <button class="btn-add" onclick="addToCart()">Add to Cart</button>
            </div>
        `).join('');
    }

    function addToCart() {
        cartCount++;
        document.getElementById('cart-counter').innerText = cartCount;
    }

    displayProducts();
