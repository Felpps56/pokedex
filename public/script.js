//Este arquivo js é o arquivo responsável por fazer a interação
//com o servido e manipular o HTML
async function fetchPokemons(){
    const container = document.getElementById("pokemon-container")
    try{
    //realizando uma requisição para a rota /pokemons do servidor
    //o comando fetch é comeando / api nativa do navegador
    //para fazer requisições
    const response = await fetch("/pokemons")

    //Pegando a resposta do servidor e transformando em json
    const pokemons = await response.json()

    pokemons.forEach((pokemons) => {
        const card = document.createElement("div")
        card.className = "pokemon-card";

        const pokemonID = pokemons.url.split("/").slice(-2)[0];
        const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonID}.png`;
        card.innerHTML = `
         <img src= "${imageUrl}" alt="${pokemons.name}">
         <h3> ${pokemons.name} </h3>`
        
        //Adicionando o card no HTML dentro do container principal
        container.appendChild(card);
    })
    }catch(error){
        console.error('Erro ao buscar Pokemon:', error)
        container.innerHTML = '<p> Não foi possível carregar os pokemons, tente novamente mas tarde. </p>'
  
    }
} 

fetchPokemons()