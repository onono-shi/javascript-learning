const products = [
    { name: "りんご", price: 500 },
    { name: "マキタ", price: 1200 },
    { name: "イヤホン", price: 800 },
    { name: "バッグ", price: 2000 },
    { name: "キーボード", price: 3500 },
    { name: "謎の商品", price: null },
    { name: "パーカー", price: 6000 },
    { name: "ダウンジャケット", price: 12000 },
];

const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const resetBtn = document.getElementById("resetBtn");
const productName = document.getElementById("productName");
const sortBtn = document.getElementById("sortBtn");
const btn = document.getElementById("btn");
const discountOnly = document.getElementById("discountOnly");

let sortHigh = false;

let searchTimer;

function searchProducts(products) {

    let result;

    if (
        minPrice.value !== "" &&
        maxPrice.value !== "" &&
        Number(minPrice.value) > Number(maxPrice.value)
    ) {
        return {
            error : "最低価格は最高価格以下にしてください"
        };
    }

    result = products.filter (product =>
        product.price !== null &&
        (minPrice.value === "" || product.price >= Number(minPrice.value)) &&
        (maxPrice.value === "" || product.price <= Number(maxPrice.value)) &&
        (productName.value === "" || product.name.includes(productName.value)) &&
        (!discountOnly.checked || calculateDiscountRate(product.price) >= 30)
    );

    let searchCondition;

    if (minPrice.value !== "" && maxPrice.value !== "") {
        searchCondition =
        `検索条件：${minPrice.value}～${maxPrice.value}円`
    } else if (minPrice.value !== "") {
        searchCondition =
        `検索条件：${minPrice.value}円以上`
    } else if (maxPrice.value !== "") {
        searchCondition =
        `検索条件：${maxPrice.value}円以下` 
    } else {
        searchCondition =
        "検索条件:指定なし"
    }

    if (sortHigh) {
        result.sort((a, b) => {
            if (a.price === null && b.price === null) return 0;
            if (a.price === null) return 1;
            if (b.price === null) return -1;

            return calculateDiscount(b.price) - calculateDiscount(a.price);
        });
    } else {
        result.sort((a, b) => {
            if(a.price === null) return 1;
            if(b.price === null) return -1;
        
            return calculateDiscount(a.price) - calculateDiscount(b.price);
        });
    }

        return {
            result: result,
            searchCondition: searchCondition
        };
}

function displayProducts(searchResult) {

    const newResult = searchResult.result.map(product =>
        product.price === null 
            ? `${product.name}<br>価格未設定`
            : `${product.name}<br>元の価格：${product.price}円<br>割引後：${calculateDiscount(product.price)}円<br>お得額:${calculateDiscountAmount(product.price)}円`
        );
    
    const displayResult = newResult.join("<br>");

    const count = newResult.length;

    const totalPrice = searchResult.result
        .filter(product => product.price !== null)
        .reduce((total, product) => {
            return total + product.price;
    }, 0);

    const discountedTotal = searchResult.result.reduce((total, product) => {
            return total + calculateDiscount(product.price);
    }, 0);

    if (newResult.length === 0) {
        document.getElementById("result").textContent =
            "該当する商品がありません";
    } else {

        const maxProduct = searchResult.result.reduce((a,b) => {
            return a.price > b.price ? a : b;
            });

        document.getElementById("result").innerHTML =
            searchResult.searchCondition + 
            "<br>検索結果：" + count + "件<br>" + 
            displayResult +
            "<br>最高価格：" + maxProduct.name + " " + maxProduct.price + "円" +
            "<br>合計金額" +  totalPrice + "円" + 
            "<br>割引後の合計金額：" + discountedTotal + "円";

    }
    
}

function runSearch(){
    const searchResult = searchProducts(products);

    if(searchResult.error) {
        document.getElementById("result").textContent =
            "⚠️ " + searchResult.error;
        return;
    }
    displayProducts(searchResult);
}

sortBtn.addEventListener("click", function() {

    sortHigh = !sortHigh;

    if(sortHigh) {
        sortBtn.textContent = "価格：高い順"
    } else {
        sortBtn.textContent = "価格：安い順"
    }

    runSearch();
});

btn.addEventListener("click", function(){
    runSearch();
});


resetBtn.addEventListener("click", function(){
    clearTimeout(searchTimer);

    minPrice.value = "";
    maxPrice.value = "";
    productName.value = "";

    discountOnly.checked = false;

    sortHigh = false;
    sortBtn.textContent = "価格：高い順";
    
    document.getElementById("result").textContent = "商品を検索してください";
});


function discountPrice(price) {
    return price * 0.9;
}

const result = discountPrice(products[1].price);
console.log(result);

const result1 = discountPrice(products[1].price);
console.log(products[1].name + "：" + result1);

function calculateTotal(price, shipping) {
    return price + shipping;
}

function displayTotal(total) {
    console.log("合計金額は" + total + "円です");
}

const total2 = calculateTotal(1800, 700);

displayTotal(total2);

products.forEach (product => {
    if(product.price === null) {
        console.log(product.name + "：価格未設定"); 
    } else {
        console.log(
            product.name + "：" +
            discountPrice(product.price) + "円"
        );
    }
})

const discountedProducts = products
    .filter(product => product.price !== null)
    .map(product =>
        product.name + "：" +
        discountPrice(product.price) + "円"
    );

console.log(discountedProducts);

discountedProducts.forEach(product => {
    console.log(product);
});

const list = document.createElement("ul");

discountedProducts.forEach(product => {
    const item = document.createElement("li");
    item.textContent = product;
    list.appendChild(item)
});

document.body.appendChild(list);

function calculateDiscount(price) {
    if(price >= 10000) {
        return price * 0.7;
    } else if(price >= 5000) {
        return price * 0.9;
    } else {
        return price;
    }
}

function calculateDiscountAmount(price) {
    return price - calculateDiscount(price);
}

function calculateDiscountRate(price) {
    const discountedPrice = calculateDiscount(price);

    const discountAmount = price - discountedPrice;

    return discountAmount / price * 100;
}

console.log(calculateDiscountRate(6000));

const discountedProducts2 = products.filter (product => 
    calculateDiscountRate(product.price) >= 30
);

console.log(discountedProducts2);

discountOnly.addEventListener("change", function(){
    runSearch();
});

productName.addEventListener("input", function() {
    debounceSearch();
});

minPrice.addEventListener("input", function() {
    debounceSearch();
});

maxPrice.addEventListener("input", function() {
    debounceSearch();
});

function debounceSearch() {
    clearTimeout(searchTimer);

    searchTimer = setTimeout(function() {
        runSearch();
    }, 300);
}

function calculatePrice(price) {
    return price - 500;
}

console.log(calculatePrice(2500));





async function getData() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        if(!response.ok) {
            throw new Error("取得失敗");
        }

        const data = await response.json(); 

        console.log(data.name);
        console.log(data.email);
    } catch(error) {
        console.log("エラー", error);
    } finally {
        console.log("処理終了")
    }
}

getData();