const API_GITHUB = "https://api.github.com";


// Forma uno asignando el link a la constante
// const API_GITHUB_USER = "https://api.github.com/users"

// Forma dos usando tmplate string
const API_GITHUB_USER = `${API_GITHUB}/users`;

const profilePhoto = document.getElementById("photo");

const profileName = document.getElementById("name");

const profileLink = document.getElementById("profileLink");

// Obteniendo los datos para mostrar en pantalla
const inputUser = document.getElementById("user");
const button = document.getElementById("buscarPerfil");

button.addEventListener("click", () => {
    const username = inputUser.value;
    console.log("username");

    cargarPerfil(username);
})

// ------------Obtener datos

// Forma moderna de hacer la funcion
const cargarPerfil = async (username) => {
    // validamos si ya existe el usuario
    const userData = JSON.parse(localStorage.getItem("user"));
    let user = userData;

    if (username) {
        if (userData) {
            if (username !== userData.username) {
                const response = await fetch(`${API_GITHUB_USER}/${username}`);
                const data = await response.json();
                user = {
                    username: data.login,
                    photo: data.avatar_url,
                    name: data.name,
                    profileLink: data.html_url
                };
                localStorage.setItem("user", JSON.stringify(user));
            } else {
                user = {
                    username: userData.login,
                    photo: userData.photo,
                    name: userData.name,
                    profileLink: userData.profileLink
                }
                console.log("obteniendo los datos desde el storage")
            }
        } else {
            if (username !== null || username !== userData.username) {
                const response = await fetch(`${API_GITHUB_USER}/${username}`);
                const data = await response.json();
                user = {
                    username: data.login,
                    photo: data.avatar_url,
                    name: data.name,
                    profileLink: data.html_url
                };
                localStorage.setItem("user", JSON.stringify(user));
            }
            console.log("obteniendo los datos desde el fetch");
        }
    }
    // mostrando los datos en la pantalla
    if (user) {
        profilePhoto.src = user.photo;
        profileName.textContent = user.name;
        profileLink.href = user.profileLink;
    } else {
        return;
    }
    

}

// Forma tradicional de hacer la funcion
// async function cargar() {
//     const response = await fetch(`${API_GITHUB_USER}/donatto22`);
//     const data = await  response.jason();
//     console.log(data)
// }

cargarPerfil()





// const prueba = document.getElementById("prueba");

//-----------------------------

// creando un objeto o elemento, puedes guardar cualquier cosa aqui
// lo que va dentro del setItem() es el nombre de esa variable que queremos crear en el local storage
// y lo segundo es el valor
// localStorage.setItem("fruta", "pera")

// -------------------------------
// Leer: así saque la linea de codigo verdura y cebolla se pueden ver desde la aplication del f12
// porque se uso localStorage
// localStorage.setItem("verdura","cebolla")

// ---------------------------------
// sessionStorage.setItem("verdura","tomate")

// ----------------------------------
// const fruta = localStorage.getItem("fruta");

// console.log( typeof fruta)

// prueba.textContent = fruta;

// borrar lo que creamos
// localStorage.removeItem("fruta")
