document.getElementById("Tarefa").addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            AdicionarTarefa();
        }
});

function AdicionarTarefa() {
    let tarefa = document.getElementById("Tarefa").value;


    if (tarefa === "") {
        alert("Por favor, insira uma tarefa.");
        return;
    }

    let li = document.createElement("li");

    li.textContent = tarefa;

    li.addEventListener("click", function() {
        li.classList.toggle("concluida");
    });

    document.getElementById("ListaTarefas").appendChild(li);

    document.getElementById("Tarefa").value = "";
}