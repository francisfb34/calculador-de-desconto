function calcularDesconto() {
  let valorOriginal = parseFloat(document.getElementById("valor").value);
  let desconto = parseFloat(document.getElementById("desconto").value);

  if (isNaN(valorOriginal) || isNaN(desconto)) {
    document.getElementById("resultado").textContent = "Preencha os dois campos!";
    return;
  }

  let valorDesconto = (valorOriginal * desconto) / 100;
  let valorFinal = valorOriginal - valorDesconto;

  document.getElementById("resultado").textContent =
    "Valor final: R$ " + valorFinal.toFixed(2);
}