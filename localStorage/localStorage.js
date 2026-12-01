displayGame();

const favoriteGameInput = document.getElementById("favoriteGameInput");
const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");

saveBtn.addEventListener("click", function(){

    if(favoriteGameInput.value.trim() === "") {
        alert("ゲーム名を入力してください");
    } else {
        favoriteGame = favoriteGameInput.value.trim();
        localStorage.setItem("favoriteGame", favoriteGame);
        displayGame();
    }
});

deleteBtn.addEventListener("click", function(){

    if(localStorage.getItem("favoriteGame") !== null) {
        localStorage.removeItem("favoriteGame");
        displayGame();
    }
});




function displayGame() {
    const savedGame = localStorage.getItem("favoriteGame");

    document.getElementById("gameName").textContent = savedGame ?? "";
}

const savedData = localStorage.getItem("games");

let loadedGames;

if(savedData !== null) {
    loadedGames = JSON.parse(savedData);
} else {
    loadedGames = [
        { name: "MineCraft", genre: "サンドボックス"},
        { name: "Street Fighter 6", genre: "格闘ゲーム"},
        { name: "League Of Legends", genre: "MOBA"}
    ];
}

const exists = loadedGames.some((game) => {
    return game.name === "Valorant";
});

if(exists === false) {
    loadedGames.push({name: "Valorant"});
} else {
    console.log("Valorantはすでに登録されています。");
}


localStorage.setItem("games", JSON.stringify(loadedGames));

const gameList = document.getElementById("gameList");

let editingGameName = null;

function renderGames(games = loadedGames) {
    gameList.innerHTML = "";

    games.forEach((game) => {
    const li = document.createElement("li");
    const deleteBtn = document.createElement("button");
    const editBtn = document.createElement("button");
    editBtn.textContent = "編集";
    deleteBtn.textContent = "削除";
    deleteBtn.value = game.name;

    deleteBtn.addEventListener("click", () => {
    loadedGames = loadedGames.filter((game) => {
        return game.name !== deleteBtn.value;
    });

    localStorage.setItem("games", JSON.stringify(loadedGames));
    renderGames();
    });

    editBtn.addEventListener("click", () => {
        gameInput.value = game.name;
        genreInput.value = game.genre ?? "";

        editingGameName = game.name;
    })

    li.textContent = `${game.name} - ${game.genre ?? "ジャンル未登録"}`;
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    gameList.appendChild(li);
});}

renderGames();

const addBtn = document.getElementById("addBtn");
const gameInput = document.getElementById("gameInput");
const genreInput = document.getElementById("genreInput");
const addGameForm = document.getElementById("addGameForm");

addGameForm.addEventListener("submit", (event) => {
    const inputName = gameInput.value.trim();
    const inputGenre = genreInput.value.trim();

    event.preventDefault();

    if(inputName === "") {
        alert("ゲーム名を入力してください");
    } else if(inputGenre === "") {
        alert("ジャンル名を入力してください")
    } else if (editingGameName !== null) {
        const duplicate = loadedGames.some((game) => {
            return game.name === inputName && game.name !== editingGameName;
        });

        if(duplicate) {
            alert("このゲームはすでに登録されています");
        } else {
            const targetGame = loadedGames.find((game) => {
                return game.name === editingGameName;
            });

            targetGame.name = inputName;
            targetGame.genre = inputGenre;

            localStorage.setItem("games", JSON.stringify(loadedGames));
            
            editingGameName = null;

            renderGames();

        

            gameInput.value = "";
            genreInput.value = "";
        }
    } else {
        const exists = loadedGames.some((game) => {
            return game.name === inputName;
        });

        if(exists === true) {
        alert("このゲームはすでに登録されています");
    } else {
        loadedGames.push({
            name: inputName,
            genre: inputGenre
        });

        localStorage.setItem("games", JSON.stringify(loadedGames));

        renderGames();

        gameInput.value = "";
        genreInput.value = "";
    }

    }
});

const genreSearchInput = document.getElementById("genreSearchInput");
const genreSearchBtn = document.getElementById("genreSearchBtn");



const genreSearchForm = document.getElementById("genreSearchForm");

genreSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();


    const searchGenre = genreSearchInput.value.trim();

    if(searchGenre === "") {
        renderGames();
    } else {

    const filteredGames = loadedGames.filter( game => {
        return game.genre?.includes(searchGenre) ?? false;
    });

    renderGames(filteredGames);
}});


console.log("A：開始");

setTimeout(() => {
    console.log("B：時間が経過");
}, 2000);

console.log("C：終了");

async function getData() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

        if(!response.ok) {
            throw new Error("取得失敗");
        }

        const data = await response.json();

        console.log(data);
    } catch(error) {
        console.log(error);
    }
}

getData();

async function getUsers() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    const users = await response.json();

    console.log(users);
}

getUsers();