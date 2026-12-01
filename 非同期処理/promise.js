    const reloadBtn = document.getElementById("reloadBtn");
    const retryBtn = document.getElementById("retryBtn");
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const resultCount = document.getElementById("resultCount");
    const toggleEmailBtn = document.getElementById("toggleEmailBtn");

    let showEmail = JSON.parse(
        localStorage.getItem("showEmail") ?? "false"
    );
    
    let loadedUsers = [];

    let filteredUsers = [];

    let searchTimer;

    let isLoading = false; 

async function getData() {

    if(isLoading) {
        return;
    }

    isLoading = true;

    const status = document.getElementById("status");

    reloadBtn.disabled = true;
    retryBtn.hidden = true;
    retryBtn.disabled = true;

    status.textContent = "読み込み中...";
    try {

        const [usersResponse, postsResponse] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users"),
            fetch("https://jsonplaceholder.typicode.com/posts")
        ]);

        if(!usersResponse.ok || !postsResponse.ok) {
            throw new Error ("取得失敗");
        }

        const [users, posts] = await Promise.all([
            usersResponse.json(),
            postsResponse.json()
        ]);

        loadedUsers = users;

        filteredUsers = users;

        renderFilteredUsers();

        renderPosts(posts);

        status.textContent = "取得完了！";

    } catch(error) {
        retryBtn.hidden = false;
        status.textContent = "取得に失敗しました。";
        console.log("エラー", error);

    } finally {
        isLoading = false;
        reloadBtn.disabled = false;
        retryBtn.disabled = false;
        console.log("データ取得完了");
    }
}

function renderPosts(posts) {
    const postList = document.getElementById("postList");

    const postHTML = posts.map(post => {
        return `<li>${post.title}-${post.body}</li>`;
    }).join("");

    postList.innerHTML = postHTML;
}

reloadBtn.addEventListener("click", function(){
    getData();
});

retryBtn.addEventListener("click", function(){
    getData();
})

function searchUsers() {
    const keyword = searchInput.value.trim().toLowerCase();

    filteredUsers = filterUsers(loadedUsers, keyword);

    renderFilteredUsers();
}

function filterUsers(users, keyword) {
    return users.filter(user => {
        return user.name.toLowerCase().includes(keyword) ||
               user.email.toLowerCase().includes(keyword);
    });
}

function displayUsers(users, showEmail) {
    const userList = document.getElementById("userList");

    const userHTML = users.map(user => {
        return `
            <li>
                ${user.name}
                ${showEmail ? `<br>${user.email}` : ""}
            </li>
            `;
    }).join("");

    userList.innerHTML = userHTML;
}

searchInput.addEventListener("input", function(){
    clearTimeout(searchTimer);

    searchTimer = setTimeout(function() {
        searchUsers();
    }, 300);
});

toggleEmailBtn.addEventListener("click", ()=> {
    showEmail = !showEmail;

    localStorage.setItem("showEmail", showEmail)

    updateToggleButton();

    renderFilteredUsers();
})

function updateToggleButton() {
    toggleEmailBtn.textContent = showEmail
        ? "メールアドレスを隠す"
        : "メールアドレスを表示する";
}

updateToggleButton();

function renderFilteredUsers() {

    resultCount.textContent = `${filteredUsers.length}件見つかりました`;

    const userList = document.getElementById("userList");

    if(filteredUsers.length === 0) {
        userList.innerHTML = "<li>該当ユーザーは居ません。</li>"
        return;
    }

    displayUsers(filteredUsers, showEmail);
}

getData();