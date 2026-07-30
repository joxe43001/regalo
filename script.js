// ===============================
// Elementos principales
// ===============================

const boton = document.getElementById("startButton");

const hero = document.getElementById("hero");

const universe = document.getElementById("universe");

const starsContainer = document.getElementById("stars");

const loveMusic = document.getElementById("loveMusic");

const photos = document.querySelector(".photos");


// ===============================
// Crear estrellas
// ===============================

function crearEstrellas(){

    // Evita duplicarlas
    if(starsContainer.children.length > 0){
        return;
    }


    for(let i = 0; i < 150; i++){

        const star = document.createElement("div");

        star.classList.add("star");


        // Posición aleatoria

        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";


        // Tamaño aleatorio

        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";

        star.style.height = size + "px";


        // Velocidad diferente de brillo

        star.style.animationDelay = Math.random() * 3 + "s";


        starsContainer.appendChild(star);

    }

}



// ===============================
// Abrir regalo
// ===============================

boton.addEventListener("click", () => {
loveMusic.volume = 0.3;

loveMusic.play();

    // Ocultar portada

    hero.classList.add("fade-out");


    setTimeout(() => {


        hero.style.display = "none";


        // Mostrar universo

        universe.classList.remove("hidden");


        universe.classList.add("fade-in");


        // Crear estrellas

        crearEstrellas();


    },1000);


});

// ===============================
// Carta del corazón
// ===============================

const loveHeart = document.getElementById("loveHeart");

const letter = document.querySelector(".love-letter");


loveHeart.addEventListener("click",()=>{

    console.log("Corazón presionado ❤️");

    letter.classList.remove("hidden");

    setTimeout(()=>{

        letter.classList.add("show");

    },100);


    // Mostrar fotos después de la carta

    setTimeout(()=>{

        photos.classList.remove("hidden");

        photos.classList.add("show");

    },3000);


});