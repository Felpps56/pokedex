//importar o express
const express = require('express') //criar nosso servidor
const axios = require('axios') //consumo de API
const path = require('path') //reconhecer arqivos estáticos HTML,CSS,JS
const { error } = require("console");

//criar servidor
const server = express()
//armazenando em uma variável a porta utilizada
const porta = 3333

//configurando o express para servir arquivos estáticos da pasta 'public'
//quando o cliente acessar o servidor, ele irá encontrar os arquivos da pasta publica
server.use(express.static(path.join(__dirname,"public")))

//Criando rota /pokemons quando o servidor receber um rquisição do tipo get
//na rota pokemons, o código será executado
server.get("/pokemons", async (req,res) => {
    try{
       //realizando uma requisição para a PokeAPI para retornar os 151 primeiros
       //pokemons.
       const response = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=1025")
       //Armazenando todas as informações retornadas
       const pokemons = response.data.results;
       //Pegando o resultado e levando o navegador em formato json
       res.json(pokemons);
    }catch(error){
        res.status(500).json({error: "Error ao buscar dados PokeAPI"})

    }    
})

server.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`)
})