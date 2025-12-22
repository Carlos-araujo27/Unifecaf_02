const API_URL = "http://localhost:8080/livros";

document.getElementById("livroForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const autor = document.getElementById("autor").value;
  const emprestimo = document.getElementById("emprestimo").value;
  const devolucao = document.getElementById("devolucao").value;

  const novoLivro = { titulo, autor, emprestimo, devolucao };

  fetch(  API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(novoLivro)
  })

  .then(res => {
  if (!res.ok) throw new Error("Erro na requisição");
  return res.text(); // ou apenas não parsear nada
})


.then(() => {
  listarLivros();




function listarLivros() {
  /*fetch(API_URL)
    .then(res => {
      if (!res.ok) throw new Error("Erro ao buscar livros");
      return res.json();
    })
    .then(livros => {
      const lista = document.getElementById("listaLivros");
      lista.innerHTML = ""; // limpa a lista antes de preencher

      livros.forEach(livro => {
        const li = document.createElement("li");
        li.textContent = `${livro.titulo} - ${livro.autor} | Empréstimo: ${livro.emprestimo} | Devolução: ${livro.devolucao}`;
        lista.appendChild(li);
      });
    })
    .catch(err => console.error("Erro ao listar livros:", err));*/
}





  
  document.getElementById("livroForm").reset();
})
  /*.then(res => res.json())
  .then(() => {
    listarLivros();
    document.getElementById("livroForm").reset();
  })*/
 .catch(err => console.error("Erro ao salvar livro:", err));

  
  
});