const savedProducts = localStorage.getItem("products");

let products;

if (savedProducts !== null) {
    products = JSON.parse(savedProducts);
} else {
    products = [
        {name: "マウス", price: 3000},
        {name: "キーボード", price: 8000},
        {name: "モニター", price: 15000}
    ];
}

products = products.map((product, index) => {
    if (product.id === undefined) {
        return {
            ...product,
            id: index +1
        };
    }
    return product;
});

const productList = document.getElementById("productList");
const productNameInput = document.getElementById("productName");
const productPriceInput = document.getElementById("productPrice");
const addButton = document.getElementById("addButton");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const priceFilterButton = document.getElementById("priceFilterButton");
const totalPrice = document.getElementById("totalPrice");
const editProductId = document.getElementById("editProductId");
const editProductPrice = document.getElementById("editProductPrice");
const editButton = document.getElementById("editButton");
const showAllButton = document.getElementById("showAllButton");
const exportButton = document.getElementById("exportButton");


function renderProducts(displayProducts = products) {
    productList.innerHTML = "";

    displayProducts.forEach(product => {
    const li = document.createElement("li");
    const deleteButton = document.createElement("button");

    li.textContent = `${product.name}:${product.price}円`;

    deleteButton.textContent = "削除";
    
    deleteButton.addEventListener("click", () => {
        const targetId = product.id;

        products = products.filter(product => {
            return product.id !== targetId;
        });
        saveProducts();
        renderProducts();
        updateTotalPrice();
    }) 
    li.appendChild(deleteButton);
    productList.appendChild(li);
    
});
}


addButton.addEventListener("click", () => {
    const inputName = productNameInput.value.trim();
    const inputPrice = productPriceInput.value;

    if (inputName === "") {
        alert("商品名を入力してください");
        return
    }

    if (inputPrice === "") {
        alert("価格を入力してください");
        return
    }

    const price = Number(inputPrice);

    if (price < 0) {
        alert("価格は０以上でお願いします");
        return
    } 

    products.push({
        id: Date.now(),
        name: inputName,
        price: price
    });

    productNameInput.value = "";
    productPriceInput.value = "";

    saveProducts();
    renderProducts();
    updateTotalPrice();
    
})

searchButton.addEventListener("click", () => {
    const keyword = searchInput.value.trim();

    const filteredProducts = products.filter(product => {
        return product.name.includes(keyword);
    })

    renderProducts(filteredProducts);
})

priceFilterButton.addEventListener("click", () => {
    const priceFilter = products.filter(product => {
        return product.price >= 10000
    });

    renderProducts(priceFilter);
    
});
function updateTotalPrice() {
    const total = products.reduce((sum, product) => {
        return sum + product.price
    },0);

    totalPrice.textContent = `合計金額：${total}円`;

}

function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

function updateProductPrice(products, id ,newPrice) { return products.map
    (product => {
        if (product.id === id) {
            return {
                ...product,
                price: newPrice
            };
        }
        return product;
    });
} 

editButton.addEventListener("click", () => {
    const id = Number(editProductId.value);
    const newPrice = Number(editProductPrice.value);

    if (editProductId.value === "") {
        alert("商品IDを入力してください");
        return;
    }
    
    if (editProductPrice.value === "") {
        alert("新しい価格を入力してください")
        return;
    }

    if (newPrice < 0) {
        alert("価格は0以上で入力してください");
        return;
    }

    const exists = products.some(product => product.id === id);

    if (!exists) {
        alert ("そのIDの商品は存在しません");
        return;
    }
    
    products = updateProductPrice(products, id, newPrice);

    saveProducts();
    renderProducts();
    updateTotalPrice();
});

showAllButton.addEventListener("click", () => {
    renderProducts();
});

exportButton.addEventListener("click", () => {
    const csvRow = products.map(product => { 
        return `${product.name},${product.price}`;});

    const csvText = csvRow.join("\n");

    const blob = new Blob ([csvText], {
        type: "text/csv"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "products.csv";

    a.click();

    URL.revokeObjectURL(url);
});


saveProducts();
renderProducts();
updateTotalPrice();
