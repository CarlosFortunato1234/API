# COLA — API CORINGA (Front + Back)
// cd backend npm install e npm run dev c n der certo npm.cmd run dev..
Modelo: cadastro de pessoas (`id`, `cpf`, `email`), baseado no código da aula. CRUD completo, HTML, CSS, JavaScript, Express, CORS e Fetch. Use esta base se a prova permitir consulta.

## 1. Abrir e rodar

1. Abra a pasta inteira no VS Code.
2. No terminal, rode:

```bash
cd backend
npm.cmd install
npm.cmd i cors
npm.cmd run dev
```

3. Deixe o terminal rodando. Abra `frontend/index.html` com **Live Server** (botão direito → Open with Live Server).
4. Teste: crie ID `1`, CPF `12345678900`, email `teste@teste.com`. Clique em Buscar Todos. Altere o email, busque novamente, depois delete o ID 1 e busque novamente.

**A lista só é atualizada ao clicar em Buscar Todos.** O banco é um array e perde os dados ao reiniciar o servidor.

## 2. Leia o enunciado antes de mexer

Exemplo: "Criar um CRUD de produtos com ID, nome, preço e estoque".

| Original | Prova (exemplo) |
|---|---|
| pessoa | produto |
| pessoas | produtos |
| id | id |
| cpf | nome |
| email | preco |
| — | estoque (novo campo) |

**Ordem:** HTML → backend → JavaScript do frontend → testar.

| Arquivo | O que alterar |
|---|---|
| `frontend/index.html` | Título, textos, inputs e seus IDs |
| `backend/index.js` | Rotas, atributos, validações e mensagens |
| `frontend/scripts/index.js` | IDs dos inputs, URL do Fetch, body e lista |
| `frontend/styles/index.css` | Só se quiser mudar aparência |
| `backend/repository/index.js` | Nada, se continuar usando array |
| `backend/package.json` | Nada |

**Dica:** Ctrl+Shift+F localiza palavras no projeto inteiro. Procure `pessoa`, `pessoas`, `cpf`, `email` e `3000`. Confira cada ocorrência; não substitua cegamente.

## 3. HTML — trocar e acrescentar campos

Antes, no `frontend/index.html`:

```html
<label class="field">
    <span>CPF:</span>
    <input type="text" id="cpf">
</label>
```

Depois, dentro da mesma div `class="fields"`:

```html
<label class="field">
    <span>Nome:</span>
    <input type="text" id="nome">
</label>
<label class="field">
    <span>Preço:</span>
    <input type="number" id="preco">
</label>
<label class="field">
    <span>Estoque:</span>
    <input type="number" id="estoque">
</label>
```

Mantenha o input `id="id"`. Substitua os labels de CPF e email pelos novos. Atualize título e textos. **Mantenha as classes CSS e os onclick:** `criar()`, `buscarTodos()`, `buscarUm()`, `alterar()`, `deletar()`.

Mantenha também estas ligações:

```html
<link rel="stylesheet" href="styles/index.css">
<!-- No corpo: mensagem e lista -->
<p class="feedback" id="resultado"></p>
<ul id="listausuarios"></ul>
<!-- No final do body -->
<script src="scripts/index.js"></script>
```

`id="listausuarios"` pode continuar assim, mesmo se a questão for produtos. O importante é o JS usar o mesmo ID. CSS é aparência, não faz requisições.

## 4. Backend — o que mudar em cada rota

No `backend/index.js`, mantenha imports, `express.json()`, `cors()` e `app.listen(3000, ...)`.

### C — POST /api/v1/produto

Troque a rota, os campos recebidos, a validação, o push e a mensagem:

```js
app.post("/api/v1/produto", (req, res) => {
    const {id, nome, preco, estoque} = req.body
    if(!id || !nome || preco === undefined || estoque === undefined){
        return res.send({message: "Envie todos os dados"})
    }
    db.push({id: Number(id), nome, preco, estoque})
    res.send({message: "Produto criado com sucesso"})
})
```

`req.body` recebe o JSON. `push` salva. O exemplo usa validação mínima de presença; se a questão exigir faixa ou tipo numérico, valide também essas regras.

### R — GET /api/v1/produtos (todos)

Só troca a rota. O array não muda:

```js
app.get("/api/v1/produtos", (req, res) => {
    res.send(db)
})
```

### R — GET /api/v1/produto/:id (um)

Troque a rota, o nome da variável e a mensagem. A lógica `find` permanece:

```js
app.get("/api/v1/produto/:id", (req, res) => {
    const id = Number(req.params.id)
    const produto = db.find(item => item.id === id)
    if(!produto){
        return res.send({message: "Produto não encontrado"})
    }
    res.send(produto)
})
```

### U — PUT /api/v1/produto/:id

O ID vem da URL. Troque os campos do body, a validação e as atribuições dentro do forEach:

```js
app.put("/api/v1/produto/:id", (req, res) => {
    const id = Number(req.params.id)
    const {nome, preco, estoque} = req.body
    let encontrou = false
    if(!nome || preco === undefined || estoque === undefined){
        return res.send({message: "Envie todos os dados"})
    }
    db.forEach(produto => {
        if(produto.id === id){
            produto.nome = nome
            produto.preco = preco
            produto.estoque = estoque
            encontrou = true
        }
    })
    if(!encontrou){
        return res.send({message: "Produto não encontrado"})
    }
    res.send({message: "Produto alterado com sucesso"})
})
```

### D — DELETE /api/v1/produto/:id

Só troca a rota, variável e mensagem. Não precisa de CPF, nome, preço etc.:

```js
app.delete("/api/v1/produto/:id", (req, res) => {
    const id = Number(req.params.id)
    const posicao = db.findIndex(produto => produto.id === id)
    if(posicao === -1){
        return res.send({message: "Produto não encontrado"})
    }
    db.splice(posicao, 1)
    res.send({message: "Produto deletado com sucesso"})
})
```

## 5. Frontend — o que mudar em cada Fetch

No `frontend/scripts/index.js`:

### C — criar()

Troque os campos, URL e body. Mantenha o resto:

```js
async function criar(){
    const id = Number(document.getElementById('id').value)
    const nome = document.getElementById('nome').value
    const preco = Number(document.getElementById('preco').value)
    const estoque = Number(document.getElementById('estoque').value)
    const response = await fetch('http://localhost:3000/api/v1/produto', {
        method: "POST",
        headers: {"content-type": "application/json"},
        body: JSON.stringify({id, nome, preco, estoque})
    })
    const data = await response.json()
    document.getElementById('resultado').innerText = data.message
}
```

### R — buscarTodos()

Troque a URL e os campos exibidos na lista:

```js
async function buscarTodos(){
    const response = await fetch('http://localhost:3000/api/v1/produtos')
    const data = await response.json()
    const lista = document.getElementById('listausuarios')
    lista.innerHTML = ""
    data.forEach(produto => {
        const li = document.createElement("li")
        li.innerText = "ID: " + produto.id + " Nome: " + produto.nome + " Preço: " + produto.preco + " Estoque: " + produto.estoque
        lista.appendChild(li)
    })
}
```

**Atenção:** `res.send(db)` retorna array → `data.forEach`. Se o backend retornar `res.send({produtos: db})` → `data.produtos.forEach`.

### R — buscarUm()

Troque a URL e os inputs preenchidos:

```js
async function buscarUm(){
    const id = Number(document.getElementById('id').value)
    const response = await fetch(`http://localhost:3000/api/v1/produto/${id}`)
    const data = await response.json()
    const resultado = document.getElementById('resultado')
    if(data.message){
        resultado.innerText = data.message
        return
    }
    document.getElementById('nome').value = data.nome
    document.getElementById('preco').value = data.preco
    document.getElementById('estoque').value = data.estoque
    resultado.innerText = 'Produto encontrado'
}
```

### U — alterar()

Igual ao criar, mas PUT, ID na URL e body sem ID:

```js
async function alterar(){
    const id = Number(document.getElementById('id').value)
    const nome = document.getElementById('nome').value
    const preco = Number(document.getElementById('preco').value)
    const estoque = Number(document.getElementById('estoque').value)
    const response = await fetch(`http://localhost:3000/api/v1/produto/${id}`, {
        method: "PUT",
        headers: {"content-type": "application/json"},
        body: JSON.stringify({nome, preco, estoque})
    })
    const data = await response.json()
    document.getElementById('resultado').innerText = data.message
}
```

### D — deletar()

Só troca a URL. ID na URL; não usa body:

```js
async function deletar(){
    const id = Number(document.getElementById('id').value)
    const response = await fetch(`http://localhost:3000/api/v1/produto/${id}`, {
        method: "DELETE"
    })
    const data = await response.json()
    document.getElementById('resultado').innerText = data.message
}
```

## 6. Tabela para consultar na hora

| Operação | Backend | Fetch | ID na URL | Body |
|---|---|---|---|---|
| Criar | push | POST | Não | Todos os campos |
| Buscar todos | res.send(db) | GET | Não | Não |
| Buscar um | find | GET | Sim | Não |
| Alterar | forEach | PUT | Sim | Campos alterados |
| Excluir | findIndex + splice | DELETE | Sim | Não |

- `req.body`: dados enviados. `req.params.id`: ID da URL.
- `JSON.stringify`: envia dados JSON. `response.json()`: lê a resposta.
- `getElementById`: acha o elemento HTML. `.value`: valor digitado. `.innerText`: texto mostrado.
- `express.json()`: permite receber JSON. `cors()`: permite acesso a partir do Live Server.

## 7. Se a prova pedir algo a mais (exemplo da avaliação de tarefas)

### Campo booleano (concluido)

HTML: `<input type="checkbox" id="concluido">`

Frontend: `const concluido = document.getElementById('concluido').checked`.

Inclua `concluido` no body, no `req.body`, no `push` e no PUT se for alterável. Para preencher o checkbox ao buscar: `document.getElementById('concluido').checked = data.concluido`.

Não use `!concluido` na validação: false é válido. Use `concluido === undefined` (ou confira `typeof concluido !== 'boolean'`).

### Inverter concluído

Exemplo de rota extra, para um CRUD que já foi adaptado para tarefas (use exatamente a rota pedida na questão):

```js
app.put('/api/v1/tarefas/:id/concluido', (req, res) => {
    const id = Number(req.params.id)
    const tarefa = db.find(item => item.id === id)
    if(!tarefa){
        return res.send({message: 'Tarefa não encontrada'})
    }
    tarefa.concluido = !tarefa.concluido
    res.send({message: 'Conclusão alterada'})
})
```

Frontend (adicione um botão com `onclick="inverter()"`):

```js
async function inverter(){
    const id = Number(document.getElementById('id').value)
    const response = await fetch(`http://localhost:3000/api/v1/tarefas/${id}/concluido`, {
        method: "PUT"
    })
    const data = await response.json()
    document.getElementById('resultado').innerText = data.message
}
```

### Filtrar pendentes

```js
app.get('/api/v1/tarefas/pendentes', (req, res) => {
    const pendentes = db.filter(item => item.concluido === false)
    res.send(pendentes)
})
```

No front, copie `buscarTodos()` e troque o nome da função, URL e campos da lista; crie um botão que chame a nova função. Se houver conflito com uma rota GET `/:id`, coloque a rota fixa antes dela.

### Impedir ID repetido

Antes do `db.push` no POST:

```js
if(db.find(item => item.id === Number(id))){
    return res.send({message: "ID já cadastrado"})
}
```

## 8. Deu erro? Confira isto

- Backend rodando? Porta do Fetch igual ao `app.listen`?
- Rota igual nos dois lados? Singular/plural correto?
- ID convertido com `Number`? CPF continua texto.
- Nome do `onclick` igual ao nome da função? Maiúsculas importam.
- `id` dos inputs iguais aos usados no JS?
- POST e PUT com `JSON.stringify`, headers JSON e `express.json()`?
- GET devolve array ou objeto com array? Confira `console.log(data)`.
- Número 0 pode ser válido: `!preco` rejeita zero. Campo numérico vazio vira 0 com `Number('')`; se o campo for obrigatório, confira `.value === ''` antes de converter.
- Olhe F12 → Console e Network e o terminal do backend. Reinicie o backend após editar.

## 9. Subir no GitHub

Crie um repositório vazio. Na raiz do projeto:

```bash
git init
git add .
git commit -m "Modelo CRUD coringa"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/API-CORINGA.git
git push -u origin main
```

Troque SEU-USUARIO e o nome do repositório conforme o que criou. O README aparece na página do GitHub. Não envie `node_modules`.

**Escopo:** o projeto pronto é o cadastro de pessoas. Os códigos de produtos acima são exemplos de como substituí-lo, e as rotas extras só devem ser usadas se forem pedidas. O repository é um array, não uma conexão MySQL. CSS simples de referência, pois o CSS original não estava acessível.
