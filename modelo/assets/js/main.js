
// Array que representa TODAS as tarefas
let tarefas = [];

// contador simples parar gerar IDs
let contador = 0;

// ELEMENTOS DOM
let input = document.getElementById('inputTarefa');
let btnAdd = document.getElementById('btn-Add');
let main = document.getElementById('areaLista');

// EVENTOS

// Adicionar tarefa
btnAdd.addEventListener('click', AddTarefa);

// Enter
input.addEventListener('keyup', function (event) {
    if (event.keyCode === 13) {
        event.preventDefault();
        AddTarefa();
    }
});
//adiciona uma nova tarefa ao array


function AddTarefa() {
    // se nao for vazio , nulo , nem indefinido
    
    let valorInput = input.value.trim();

    if (valorInput === "") {
        alert('Digite uma tarefa!');
        input.focus();
        return;
       
    }
    contador++;
tarefas.push({
    id: contador,
    texto: valorInput,
    concluida:false
})

    input.value = "";
    input.focus();
    salvarLocalStorage();
    renderizar();

}
function renderizar(){
    main.innerHTML="";
    tarefas.sort((a,b)=> a.concluida - b.concluida);
    tarefas.forEach(tarefa=>{
        const item = document.createElement('div');
        item.className = `item ${tarefa.concluida ? 'clicado' : ''}`;
        item.id = tarefa.id;

          item.innerHTML = `
            <div class="item-icone">
                <i class="material-symbols-outlined">
                    ${tarefa.concluida ? "check_circle" : "circle"}
                </i>
            </div>

            <div class="item-nome">${tarefa.texto}</div>

            <div class="item-botao">
                <button class="delete">Delete</button>
            </div>
        `;

        item.querySelector(".item-icone")
            .addEventListener("click", () => marcarTarefa(tarefa.id));

        item.querySelector(".item-nome")
            .addEventListener("click", () => marcarTarefa(tarefa.id));

        item.querySelector(".delete")
            .addEventListener("click", () => deletar(tarefa.id));
            main.appendChild(item);

       
        
    });
}

function deletar(id){
    if(!confirm("Deseja realmente deletar essa tarefa?"))return;
    {
     tarefas = tarefas.filter(tarefa=>tarefa.id !== id);
     salvarLocalStorage();
     renderizar();   
    }
}
function marcarTarefa(id){
    tarefas = tarefas.map(tarefa =>
        tarefa.id === id
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
    );

    salvarLocalStorage();
    renderizar();
}

function carregarLocalStorage(){
    const dados = localStorage.getItem("tarefas");
    if(dados){
        tarefas = JSON.parse(dados);
        contador = tarefas.length
        ? Math.max(...tarefas.map(t => t.id))
        : 0;

        renderizar();
    }
}
carregarLocalStorage();

function salvarLocalStorage(){
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}