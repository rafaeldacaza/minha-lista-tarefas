
// ==========================================
// ETAPA 2 - ESTADO INICIAL E PERSISTÊNCIA
// ==========================================

// Referências do DOM
const formulario = document.getElementById("form-tarefa");
const inputTarefa = document.getElementById("input-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");

// Chave do localStorage
const chaveStorage = "minha-lista-de-tarefas";

// Array de tarefas
let tarefas = JSON.parse(localStorage.getItem(chaveStorage)) || [];


// Função 1: salvarTarefas()
function salvarTarefas() {
    // Converte o array para JSON
    const tarefasJSON = JSON.stringify(tarefas);

    // Salva os dados no localStorage
    localStorage.setItem(chaveStorage, tarefasJSON);
}


// ==========================================
// ETAPA 3 - MANIPULAÇÃO DE DADOS
// ==========================================

// Função 2: adicionarTarefa(texto)
function adicionarTarefa(texto) {

    // Cria um novo objeto de tarefa
    const novaTarefa = {
        id: Date.now(),
        texto: texto.trim(),
        concluida: false
    };

    // Adiciona a tarefa ao array
    tarefas.push(novaTarefa);

    // Salva no localStorage
    salvarTarefas();

    // Atualiza a tela
    renderizarTarefas();
}


// Função 3: alternarTarefa(id)
function alternarTarefa(id) {

    // Percorre o array e altera a tarefa correspondente
    tarefas = tarefas.map(tarefa => {

        if (tarefa.id === id) {
            return {
                ...tarefa,
                concluida: !tarefa.concluida
            };
        }

        return tarefa;
    });

    // Salva no localStorage
    salvarTarefas();

    // Atualiza a tela
    renderizarTarefas();
}


// Função 4: removerTarefa(id)
function removerTarefa(id) {

    // Remove a tarefa usando filter()
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);

    // Salva no localStorage
    salvarTarefas();

    // Atualiza a tela
    renderizarTarefas();
}


// ==========================================
// ETAPA 4 - RENDERIZAÇÃO
// ==========================================

// Função 5: renderizarTarefas()
function renderizarTarefas() {

    // Limpa a lista antes de renderizar
    listaTarefas.innerHTML = "";

    // Verifica se não existem tarefas
    if (tarefas.length === 0) {

        const mensagem = document.createElement("li");

        mensagem.textContent = "Nenhuma tarefa cadastrada.";
        mensagem.classList.add("mensagem-vazia");

        listaTarefas.appendChild(mensagem);

        return;
    }

    // Percorre todas as tarefas
    tarefas.forEach(tarefa => {

        // Cria o elemento li
        const item = document.createElement("li");

        // Cria o checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;

        // Evento para concluir ou desmarcar
        checkbox.addEventListener("change", () => {
            alternarTarefa(tarefa.id);
        });

        // Cria o span com o texto da tarefa
        const texto = document.createElement("span");

        texto.textContent = tarefa.texto;

        // Aplica estilo se a tarefa estiver concluída
        if (tarefa.concluida) {
            texto.classList.add("concluida");
        }

        // Cria o botão remover
        const botaoRemover = document.createElement("button");

        botaoRemover.textContent = "Remover";

        // Evento para remover a tarefa
        botaoRemover.addEventListener("click", () => {
            removerTarefa(tarefa.id);
        });

        // Adiciona os elementos ao li
        item.appendChild(checkbox);
        item.appendChild(texto);
        item.appendChild(botaoRemover);

        // Adiciona o li à lista
        listaTarefas.appendChild(item);
    });
}


// ==========================================
// EVENTO DO FORMULÁRIO
// ==========================================

formulario.addEventListener("submit", function(event) {

    // Impede o recarregamento da página
    event.preventDefault();

    // Obtém o texto digitado
    const texto = inputTarefa.value.trim();

    // Verifica se o campo não está vazio
    if (texto === "") {
        inputTarefa.focus();
        return;
    }

    // Adiciona a nova tarefa
    adicionarTarefa(texto);

    // Limpa o campo
    inputTarefa.value = "";

    // Devolve o foco ao campo
    inputTarefa.focus();
});


// ==========================================
// CARREGAMENTO INICIAL
// ==========================================

// Exibe as tarefas salvas anteriormente
renderizarTarefas();
