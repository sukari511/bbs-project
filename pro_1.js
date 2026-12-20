
const btn = document.getElementById("btn");
const board = document.getElementById("board");

const allThemeBtn =
    document.getElementById("all-theme-btn");

allThemeBtn.onclick = function(){

    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        post.style.display =
            "block";

    });

};

const chatThemeBtn =
    document.getElementById("chat-theme-btn");

chatThemeBtn.onclick = function(){

    /*
    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        const theme =
            post.querySelector(".theme")
                .textContent;

        if (theme.includes("雑談")) {
            
            post.style.display =
                "block";

        }else{

            post.style.display =
                "none";

        }

    });
    */

    filterTheme("雑談")

};

const investThemeBtn =
    document.getElementById("invest-theme-btn");


investThemeBtn.onclick = function(){

    /*
    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        const theme =
            post.querySelector(".theme")
                .textContent;

        if(theme.includes("投資")){
            
            post.style.display =
                "block";

        }else{

            post.style.display =
                "none";

       
        }

    });
    */

    filterTheme("投資");

};

const gameThemeBtn =
    document.getElementById("game-theme-btn");

gameThemeBtn.onclick = function(){

    /*
    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        const theme =
            post.querySelector(".theme")
                .textContent;
        
        if(theme.includes("ゲーム")){

            post.style.display =
                "block";

        }else{

            post.style.display =
                "none";

        }

    });
    */

    filterTheme("ゲーム");

};

const loveThemeBtn =
    document.getElementById("love-theme-btn");

loveThemeBtn.onclick = function(){

    /*
    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        const theme =
            post.querySelector(".theme")
                .textContent;

        if(theme.includes("恋愛")){

            post.style.display =
                "block";

        }else{

            post.style.display =
                "none";

        }

    });
    */

    filterTheme("恋愛");

};

let darkMode = false;

const savedDarkMode =
    localStorage.getItem("darkMode");

if(savedDarkMode === "on"){

    document.body.style.backgroundColor =
        "#333";

    document.body.style.color =
        "white";

    darkMode = true;

    applyDarkMode();

}

const searchBtn =
    document.getElementById("search-btn");

const searchInput =
    document.getElementById("search");

const nameSearchBtn =
    document.getElementById("name-search-btn");

const messageSearchBtn =
    document.getElementById("message-search-btn");

const resetBtn =
    document.getElementById("reset-btn");

const newestBtn =
    document.getElementById("newest-btn");

const oldestBtn =
    document.getElementById("oldest-btn");

const darkModeBtn =
    document.getElementById("dark-mode-btn");

const saveNameBtn =
    document.getElementById("save-name-btn");

const savedNickname =
    localStorage.getItem("nickname");

if(savedNickname){

    document.getElementById("name").value =
        savedNickname;

}

saveNameBtn.onclick = function(){

    const name =
        document.getElementById("name")
            .value;

    localStorage.setItem(
        "nickname",
        name
    );

    /*
    console.log("ニックネーム保存");
    */

};

darkModeBtn.onclick = function(){

    if(darkMode === false){

    document.body.style.backgroundColor =
        "#333";

    document.body.style.color =
        "white";

    /*
    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        post.style.backgroundColor =
            "#444";

    });
    */

    applyDarkMode();

    darkMode = true;

    localStorage.setItem(
        "darkMode",
        "on"
    );

    }else{

        document.body.style.backgroundColor =
            "#f0f8ff";

        document.body.style.color =
            "black";

        const posts =
            document.querySelectorAll(".post");

        posts.forEach(function(post){

            post.style.backgroundColor =
                "#f5fbff";

        });

        const areas =
            document.querySelectorAll(
                ".theme-area, .form-area, .search-area, .setting-area"
            );

        areas.forEach(function(area){

            area.style.backgroundColor =
                "white";

        });

        darkMode = false;

        localStorage.setItem(
            "darkMode",
            "off"
        );

    }

};

newestBtn.onclick = function(){

    let messages =
        JSON.parse(
            localStorage.getItem("messages")
        ) || [];

    messages.sort(function(a, b){

        return b.number - a.number;

    });

    board.innerHTML = "";

    messages.forEach(function(post){

        board.appendChild(
            createPostElement(post)
        );

        /*
        board.innerHTML += `
            <div class="post">
                <h2>No.${post.number}</h2>
                <h3>${post.name}</h3>

                <p class="theme">
                    🏷️ ${post.theme || "雑談"}
                </p>

                <p>${post.date}</p>
                <p class="message-text">${post.message}</p>

                <button class="like-btn">
                    👍 ${post.likes || 0}
                </button>

                <button class="edit-btn">
                    編集
                </button>

                <button class="delete-btn">
                    削除
                </button>
            </div>
        `;
        */
        
    });

    setupDeleteButtons();
    setupEditButtons();
    setupLikeButtons();

    if(darkMode){

        applyDarkMode();

    }

};

oldestBtn.onclick = function(){

    let messages =
        JSON.parse(
            localStorage.getItem("messages")
        ) || [];

    messages.sort(function(a, b){

        return a.number - b.number;

    });

    board.innerHTML = "";

    messages.forEach(function(post){

        board.appendChild(
            createPostElement(post)
        );

        /*
        board.innerHTML += `
            <div class="post">
                <h2>No.${post.number}</h2>
                <h3>${post.name}</h3>

                <p class="theme">
                    🏷️ ${post.theme || "雑談"}
                </p>

                <p>${post.date}</p>
                <p class="message-text">${post.message}</p>

                <button class="like-btn">
                    👍 ${post.likes || 0}
                </button>

                <button class="edit-btn">
                    編集
                </button>

                <button class="delete-btn">
                    削除
                </button>
            </div>
        `;4*/
        
    });

    setupDeleteButtons();
    setupEditButtons();
    setupLikeButtons();

    if(darkMode){

        applyDarkMode();

    }

};

nameSearchBtn.onclick = function(){

    const keyword =
        searchInput.value;

    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        const name =
            post.querySelector("h3")
                .textContent;

            if(name.includes(keyword)){

                post.style.display = "block";

            }else{

                post.style.display = "none";

            }
    });

};

resetBtn.onclick = function(){

    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        post.style.display = "block";

    });
    
};

messageSearchBtn.onclick = function(){

    const keyword =
        searchInput.value;

    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        const message =
            post.querySelector(".message-text")
                .textContent;

        if(message.includes(keyword)){

            post.style.display = "block";

        }else{

            post.style.display = "none";

        }
    });
};

searchBtn.onclick = function(){

    const keyword =
        searchInput.value;

    console.log(keyword);

    const posts =
        document.querySelectorAll(".post");

    console.log(posts);

    posts.forEach(function(post){

        const name =
            post.querySelector("h3").textContent;

        const message =
        post.querySelector(".message-text")
            .textContent;

        if(
            name.includes(keyword) ||
            message.includes(keyword)
        ){

            post.style.display = "block";
            
        }else{

            post.style.display = "none";

        }

    });

};

btn.addEventListener("click", function() {

    const name = document.getElementById("name").value;
    const message = document.getElementById("message").value;

    const theme =
        document.getElementById("theme")
            .value;

    if(name === "" && message == ""){

        alert("名前と内容を入力してください");

        return;
    }

    if(name === ""){

        alert("名前を入力してください");

        return;
    }

    if(message === ""){

        alert("内容を入力してください");

        return;
    }

    /*
    localStorage.setItem("lastMessage", message);
    */

    /*
    let messages = [];

    messages.push(message);

    localStorage.setItem("messages", JSON.stringify(messages));
    */

    let messages = JSON.parse(localStorage.getItem("messages")) || [];

    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    const hour = date.getHours();
    const minute = String(date.getMinutes()).padStart(2, "0");

    let nextNumber = 1;

    if(messages.length > 0){

        /*
        nextNumber =
            messages[messages.length - 1].number + 1;
        */

        nextNumber = Math.max(
            ...messages.map(function(post){
                return post.number;
            })
        ) + 1;

    }

    const post = {
        number: nextNumber,
        name: name,
        theme: theme,
        message: message,
        likes: 0,
        date: `${year}/${month}/${day} ${hour}:${minute}`
    }

    messages.push(post);

    localStorage.setItem("messages", JSON.stringify(messages));

    updatePostCount();

    /*
    console.log(message);
    */

    board.appendChild(
        createPostElement(post)
    );

    /*
    board.innerHTML += `
    <div class="post">
        <h2>No.${post.number}</h2>
        <h3>${name}</h3>

        <p class="theme">
            🏷️ ${theme}
        </p>

        <p>${year}/${month}/${day} ${hour}:${minute}</p>
        <p class="message-text">${message}</p>

        <button class="like-btn">
            👍 ${post.likes}
        </button>

        <button class="edit-btn">編集</button>
        <button class="delete-btn">削除</button>
    </div>
    `;
    */

    /*
    const deleteButtons = document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(function(button){

        button.onclick = function(){

            /*
            this.parentElement.remove();
            */

            /*
            const postText =
                this.parentElement.querySelector(".message-text").textContent;

            let messages =
                JSON.parse(localStorage.getItem("messages")) || [];

            messages = messages.filter(function(post){
                return post.message !== postText;

            });

            localStorage.setItem(
                "messages",
                JSON.stringify(messages)
            );

            this.parentElement.remove();

        };

    });
    */
   setupDeleteButtons();
   setupEditButtons();
   setupLikeButtons();

    if(darkMode){

        applyDarkMode();
        
    }

    /*
    document.getElementById("name").value = "";
    */
    
    document.getElementById("message").value = "";
    
});

/*
localStorage.setItem("test", "こんにちは");

console.log(localStorage.getItem("test"));
*/

console.log(localStorage.getItem("messages"));

/*
const savedMessage = localStorage.getItem("messages");

if(savedMessage){
​‌


    board.innerHTML += `
        <div class="post">
            <h3>保存された投稿</h3>
            <p>${savedMessage}</p>
        </div>
    `;

}
*/

const savedMessages =
JSON.parse(localStorage.getItem("messages")) || [];

/*
document.getElementById("post-count").textContent =
    `投稿数：${savedMessages.length}件`;
*/

updatePostCount();

savedMessages.forEach(function(msg){

    board.appendChild(
        createPostElement(msg)
    );

    /*
    board.innerHTML +=`
        <div class="post">
            <h2>No.${msg.number}</h2>
            <h3>${msg.name}</h3>

            <p class="theme">
                🏷️ ${msg.theme || "雑談"}
            </p>
            
            <p>${msg.date}</p>
            <P class="message-text">${msg.message}</P>

            <button class="like-btn">
                👍 ${msg.likes}
            </button>

            <button class="edit-btn">編集</button>
            <button class="delete-btn">削除</button>
        </div>
    `;
    */

});

setupDeleteButtons();
setupEditButtons();
setupLikeButtons();

if(savedDarkMode === "on"){

const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        post.style.backgroundColor =
            "#444";

    });

}



function setupDeleteButtons(){
    
    const deleteButtons =
        document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(function(button){
        
        button.onclick = function(){

            /*
            const postText =
                this.parentElement
                    .querySelector(".message-text")
                    .textContent;
            */
           const postNumber =
            Number(
                this.parentElement
                    .querySelector("h2")
                    .textContent
                    .replace("No.","")
            );

            let messages =
                JSON.parse(
                    localStorage.getItem("messages")
                ) || [];
            
            messages = messages.filter(function(post){

                /*
                return post.message !== postText;
                */
               return post.number !== postNumber;

            });

            localStorage.setItem(
                "messages",
                JSON.stringify(messages)
            );

            updatePostCount();
            
            this.parentElement.remove();

        };
    });
}


function updatePostCount(){

    const messages =
        JSON.parse(localStorage.getItem("messages")) || [];
    
    document.getElementById("post-count").textContent =
        `投稿：${messages.length}件`;
}


function setupEditButtons(){

    const editButtons =
        document.querySelectorAll(".edit-btn");
    
        editButtons.forEach(function(button){
            
            button.onclick = function(){

                const messageElement =
                    this.parentElement
                        .querySelector(".message-text");

                const postNumber =
                    Number(
                        this.parentElement
                            .querySelector("h2")
                            .textContent
                            .replace("No.","")
                    )
                
                const newMessage =
                    prompt(
                        "新しい内容を入力してください",
                        messageElement.textContent
                    );
                
                if(newMessage){

                    let messages =
                        JSON.parse(localStorage.getItem("messages")) || [];

                    const oldMessage =
                        messageElement.textContent;
                    
                    messages.forEach(function(post){

                        if(post.number === postNumber){

                            post.message = newMessage;

                        }

                    });

                    /*
                    console.log(messages);
                    */

                    localStorage.setItem(
                        "messages",
                        JSON.stringify(messages)
                    );

                    messageElement.textContent =
                        newMessage;
                    
                }
            };
        });
}

function setupLikeButtons() {
    
    const likeButtons =
        document.querySelectorAll(".like-btn");
    
    likeButtons.forEach(function(button){

        button.onclick = function(){

            const currentText =
                button.textContent;

            const currentLikes =
                Number(
                    currentText.replace("👍","")
                );

            button.textContent =
                `👍 ${currentLikes + 1}`;

            const postNumber =
                Number(
                    this.parentElement
                        .querySelector("h2")
                        .textContent
                        .replace("No.","")
                );

            let messages =
                JSON.parse(
                    localStorage.getItem("messages")
                ) || [];

            messages.forEach(function(post){

                if ((post.number === postNumber)) {

                    post.likes++;
                    
                }
            });

            localStorage.setItem(
                "messages",
                JSON.stringify(messages)
            );


        };
    });
}

function applyDarkMode(){

    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        post.style.backgroundColor =
            "#444";

    });

    const areas =
        document.querySelectorAll(
            ".theme-area, .form-area, .search-area, .setting-area"
        );

    areas.forEach(function(area){

        area.style.backgroundColor =
            "#444";

    });

}

function filterTheme(themeName){

    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post){

        const theme =
            post.querySelector(".theme")
                .textContent;

        if(theme.includes(themeName)){

            post.style.display =
                "block";

        }else{

            post.style.display =
                "none";

        }

    });

}

function createPostElement(post){

    const div = document.createElement("div");
    div.className = "post";

    const h2 = document.createElement("h2");
    h2.textContent = `No.${post.number}`;

    const h3 = document.createElement("h3");
    h3.textContent = post.name;

    const theme = document.createElement("p");
    theme.className = "theme";
    theme.textContent = `🏷️ ${post.theme || "雑談"}`;

    const date = document.createElement("p");
    date.textContent = post.date;

    const message = document.createElement("p");
    message.className = "message-text";
    message.textContent = post.message;

    const likeBtn = document.createElement("button");
    likeBtn.className = "like-btn";
    likeBtn.textContent = `👍 ${post.likes || 0}`;

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "編集";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "削除";

    div.appendChild(h2);
    div.appendChild(h3);
    div.appendChild(theme);
    div.appendChild(date);
    div.appendChild(message);
    div.appendChild(likeBtn);
    div.appendChild(editBtn);
    div.appendChild(deleteBtn);

    return div;

    /*
    return `
        <div class="post">
            <h2>No.${post.number}</h2>
            <h3>${post.name}</h3>

            <p class="theme">
                🏷️ ${post.theme || "雑談"}
            </p>

            <p>${post.date}</p>

            <p class="message-text">
                ${post.message}
            </p>

            <button class="like-btn">
                👍 ${post.likes}
            </button>

            <button class="edit-btn">
                編集
            </button>

            <button class="delete-btn">
                削除
            </button>
        </div>
    `;
    */

}
