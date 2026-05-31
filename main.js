const API = "https://fakestoreapi.com/users";
const usersBlock = document.querySelector("#users");

async function getUsers() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Ошибка получения данных");
        }

        const users = await response.json();

        renderUsers(users);

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

async function createUser() {
    try {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: "test@gmail.com",
                username: "testuser",
                password: "123456",
                name: {
                    firstname: "Ali",
                    lastname: "User"
                }
            })
        });

        const data = await response.json();

        console.log("Создан:", data);

        alert("Пользователь добавлен");

    } catch (error) {
        console.error(error);
    }
}

async function deleteUser(id) {
    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        console.log("Удален:", data);

        alert(`Пользователь ${id} удален`);

    } catch (error) {
        console.error(error);
    }
}

function renderUsers(users) {
    usersBlock.innerHTML = "";

    users.forEach(user => {
        usersBlock.innerHTML += `
            <div class="card">
                <h2>${user.name.firstname} ${user.name.lastname}</h2>

                <p>Email: ${user.email}</p>

                <p>Username: ${user.username}</p>

                <button
                    class="delete"
                    onclick="deleteUser(${user.id})"
                >
                    Удалить
                </button>
            </div>
        `;
    });
}

document
    .querySelector("#getBtn")
    .addEventListener("click", getUsers);

document
    .querySelector("#addBtn")
    .addEventListener("click", createUser);