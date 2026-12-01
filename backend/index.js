// MODELO CORINGA: troque as rotas, os campos e as regras do enunciado.
import express from "express";
import db from './repository/index.js'
import cors from 'cors'
const app = express();

app.use(express.json())
app.use(cors())

// C - POST: recebe campos do body, valida e salva no array.
// ADAPTAR: rota, campos, validacao e objeto do push.
app.post("/api/v1/pessoa", (req, res) => {
    const {id, cpf, email} = req.body // ADAPTAR: campos do cadastro

    if(!id || !cpf || !email){ // ADAPTAR: campos obrigatórios
        res.send({ message: "Avisar que é pra enviar tudo" })
        return
    }

    db.push({ id: Number(id), cpf, email }) // ADAPTAR: objeto salvo
    res.send({ message: "Pessoa criada com sucesso" })
})

// R - GET por ID: params pega o ID da URL. find procura um registro.
app.get("/api/v1/pessoa/:id", (req, res) => {
    const id = Number(req.params.id)
    const pessoa = db.find(item => item.id === id)

    if(!pessoa){
        res.send({ message: "Pessoa não encontrada!" })
        return
    }

    res.send(pessoa)
})

// R - GET todos: devolve o array diretamente (sem objeto pessoas).
app.get("/api/v1/pessoas", (req, res) => {
    res.send(db)
})

// U - PUT: recebe ID pela URL e novos dados pelo body.
// ADAPTAR: rota, campos e atribuicoes dentro do forEach.
app.put("/api/v1/pessoa/:id", (req, res) => {
    const id = Number(req.params.id)
    const {cpf, email} = req.body // ADAPTAR: campos alteráveis
    let encontrou = false

    if(!cpf || !email){
        return res.send({ message: "Envie CPF e email" })
    }

    db.forEach(pessoa => {
        if(pessoa.id === id){
            // ADAPTAR: atribuir os novos valores.
            pessoa.cpf = cpf
            pessoa.email = email
            encontrou = true
        }
    })

    if(!encontrou){
        return res.send({ message: "Pessoa não encontrada!" })
    }

    res.send({ message: "Pessoa alterada com sucesso" })
})

// D - DELETE: findIndex encontra a posicao; splice remove 1 item.
// ADAPTAR: rota, nome do registro e mensagens.
app.delete("/api/v1/pessoa/:id", (req, res) => {
    const id = Number(req.params.id)
    const posicao = db.findIndex(pessoa => pessoa.id === id)

    if(posicao === -1){
        return res.send({ message: "Pessoa não encontrada!" })
    }

    db.splice(posicao, 1)
    res.send({ message: "Pessoa deletada com sucesso" })
})

app.listen(3000, () => {
    console.log(`Servidor rodando em http://localhost:3000`);
});
