

const favoritos = document.querySelectorAll(".favorito");


favoritos.forEach((botao) => {


    botao.addEventListener("click", () => {


        botao.classList.toggle("favoritado");


        const icone = botao.querySelector("i");


        if (botao.classList.contains("favoritado")) {


            icone.classList.remove("fa-regular");
            icone.classList.add("fa-solid");


        } else {


            icone.classList.remove("fa-solid");
            icone.classList.add("fa-regular");


        }


    });


});