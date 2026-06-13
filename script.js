let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
);
if (tarefas === null) {
    tarefas = [];
}

document.getElementById("Tarefa").addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            AdicionarTarefa();
        }
});

function CriarTarefaNaTela(tarefa) {
    let li = document.createElement("li");

    let botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "X";
    botaoExcluir.addEventListener("click", function() {
        li.remove();
    });
    li.appendChild(botaoExcluir);

    let span = document.createElement("span");
    span.textContent = tarefa;
    li.appendChild(span);

    

    span.addEventListener("click", function() {
        span.classList.toggle("concluida");
    });

    document.getElementById("ListaTarefas").appendChild(li);

}

    
function AdicionarTarefa() {
    let tarefa = document.getElementById("Tarefa").value;
    if (tarefa === "") {
            alert("Por favor, insira uma tarefa.");
            return;
        }  

    tarefas.push(tarefa);

    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );

     CriarTarefaNaTela(tarefa);
    console.log(tarefas);
}   

tarefas.forEach(function(tarefa) {
    CriarTarefaNaTela(tarefa);

    document.getElementById("Tarefa").value = "";
});
 // lembrar de mudar o botão excluir para remover a tarefa do array e do localStorage também.