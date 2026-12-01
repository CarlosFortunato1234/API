// GUIA: leia o README.md. Troque somente rotas, campos e mensagens conforme a questão.
// Os IDs dos inputs devem ser iguais aos usados no HTML.
// C - POST: pega valores dos inputs e envia JSON.
async function criar(){
    const id = Number(document.getElementById('id').value)
    // ADAPTAR: ler os campos solicitados no enunciado.
    const cpf = document.getElementById('cpf').value
    const email = document.getElementById('email').value

    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch('http://localhost:3000/api/v1/pessoa', {
        "method": "POST",
        "headers": {
            "content-type": "application/json"
        },
        "body": JSON.stringify({id, cpf, email}) // ADAPTAR: campos do POST
    })

    const data = await response.json()
    const resultado = document.getElementById('resultado')
    resultado.innerText = data.message
}

// R - GET: recebe um array e monta os itens da lista.
async function buscarTodos(){
    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch('http://localhost:3000/api/v1/pessoas')
    const data = await response.json()
    const lista = document.getElementById('listausuarios')

    lista.innerHTML = ""
    data.forEach(pessoa => {
        const li = document.createElement("li")
        // ADAPTAR: campos exibidos na lista.
        li.innerText = "ID: " + pessoa.id + " CPF: " + pessoa.cpf + " EMAIL: " + pessoa.email
        lista.appendChild(li)
    })
}

// U - PUT: ID na URL, novos campos no body.
async function alterar(){
    const id = Number(document.getElementById('id').value)
    // ADAPTAR: ler os campos solicitados no enunciado.
    const cpf = document.getElementById('cpf').value
    const email = document.getElementById('email').value

    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch(`http://localhost:3000/api/v1/pessoa/${id}`, {
        method: "PUT",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({cpf, email}) // ADAPTAR: campos do PUT (ID na URL)
    })

    const data = await response.json()
    document.getElementById('resultado').innerText = data.message
}

// D - DELETE: basta o ID na URL.
async function deletar(){
    const id = Number(document.getElementById('id').value)

    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch(`http://localhost:3000/api/v1/pessoa/${id}`, {
        method: "DELETE"
    })

    const data = await response.json()
    document.getElementById('resultado').innerText = data.message
}

// R - GET por ID: consulta uma pessoa e preenche os campos.
async function buscarUm(){
    const id = Number(document.getElementById('id').value)
    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch(`http://localhost:3000/api/v1/pessoa/${id}`)
    const data = await response.json()
    const resultado = document.getElementById('resultado')

    if(data.message){
        resultado.innerText = data.message
        return
    }

    // ADAPTAR: campos que serão preenchidos após a busca.
    document.getElementById('cpf').value = data.cpf
    document.getElementById('email').value = data.email
    resultado.innerText = 'Pessoa encontrada'
}
