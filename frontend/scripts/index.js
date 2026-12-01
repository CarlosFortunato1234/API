
// Os IDs dos inputs devem ser iguais aos usados no HTML.
// C - POST: pega valores dos inputs e envia JSON.
async function criar(){
    const id = Number(document.getElementById('id').value)
    // ADAPTAR: ler os campos solicitados no enunciado.
    const descricao = document.getElementById('descricao').value
    const data = document.getElementById('data').value
    const concluido = document.getElementById('concluido').checked

    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch('http://localhost:3004/api/v1/tarefa', {
        "method": "POST",
        "headers": {
            "content-type": "application/json"
        },
        "body": JSON.stringify({id, descricao, data, concluido}) // ADAPTAR: campos do POST
    })

    const dados = await response.json()
    const resultado = document.getElementById('resultado')
    resultado.innerText = dados.message
}

// R - GET: recebe um array e monta os itens da lista.
async function buscarTodos(){
    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch('http://localhost:3004/api/v1/tarefa')
    const data = await response.json()
    const lista = document.getElementById('listatarefas')

    lista.innerHTML = ""
    data.forEach(tarefa => {
        const li = document.createElement("li")
        // ADAPTAR: campos exibidos na lista.
        li.innerText = "ID: " + tarefa.id + " descricao: " + tarefa.descricao + " DATA " + tarefa.data + " CONCLUÍDO: " + tarefa.concluido
        lista.appendChild(li)
    })
}

// U - PUT: ID na URL, novos campos no body.
async function alterar(){
    const id = Number(document.getElementById('id').value)
    // ADAPTAR: ler os campos solicitados no enunciado.
    const descricao = document.getElementById('descricao').value
    const data = document.getElementById('data').value

    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch(`http://localhost:3004/api/v1/tarefa/${id}`, {
        method: "PUT",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({data, descricao}) // ADAPTAR: campos do PUT (ID na URL)
    })

    const dados = await response.json()
    document.getElementById('resultado').innerText = dados.message
}

// D - DELETE: basta o ID na URL.
async function deletar(){
    const id = Number(document.getElementById('id').value)

    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch(`http://localhost:3004/api/v1/tarefa/${id}`, {
        method: "DELETE"
    })

    const dados = await response.json()
    document.getElementById('resultado').innerText = dados.message
}

// R - GET por ID: consulta uma pessoa e preenche os campos.
async function buscarUm(){
    const id = Number(document.getElementById('id').value)
    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch(`http://localhost:3004/api/v1/tarefa/${id}`)
    const dados= await response.json()
    const resultado = document.getElementById('resultado')

    if(dados.message){
        resultado.innerText = dados.message
        return
    }

    // ADAPTAR: campos que serão preenchidos após a busca.
      document.getElementById('id').value = dados.id
      document.getElementById('descricao').value = dados.descricao
      document.getElementById('data').value = dados.data
      document.getElementById('concluido').checked = dados.concluido

        resultado.innerText = 'Tarefa encontrada'
}

async function alterarConcluido(){
    const id = Number(document.getElementById('id').value)

    const response = await fetch(`http://localhost:3004/api/v1/tarefas/${id}/concluido`, {
        method: "PUT"
    })

    const dados = await response.json()

    if(dados.message){
        document.getElementById('resultado').innerText = dados.message
        return
    }

    document.getElementById('concluido').checked = dados.concluido

    buscarTodos()
}

// R - GET por ID: consulta uma pessoa e preenche os campos.
async function buscarPendente(){
    const id = Number(document.getElementById('id').value)
    // ADAPTAR: mesma rota e porta do backend.
    const response = await fetch(`http://localhost:3004/api/v1/tarefa/${id}/pendente`)
    const dados= await response.json()
    const resultado = document.getElementById('resultado')

    const lista = document.getElementById('listatarefas')
lista.innerHTML = ""

    if(dados.message){
        resultado.innerText = dados.message
        return
    }

    // ADAPTAR: campos que serão preenchidos após a busca.
      document.getElementById('id').value = dados.id
      document.getElementById('descricao').value = dados.descricao
      document.getElementById('data').value = dados.data
      document.getElementById('concluido').checked = dados.concluido
     
      const li = document.createElement("li")


li.innerText = "ID: " + dados.id + " DESCRICAO: " + dados.descricao + " DATA: " + dados.data + " CONCLUÍDO: " + dados.concluido

lista.appendChild(li)

        resultado.innerText = 'Tarefa pendente encontrada'
}