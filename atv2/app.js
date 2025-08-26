const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora/:numUm/:numDois/:operacao", (req, res) => {
  try {
    const { operacao, numUm, numDois } = req.query;

    const numeroUm = parseFloat(numUm);
    const numeroDois = parseFloat(numDois);

    if (isNaN(numeroUm) || isNaN(numeroDois)) {
      return res.send("Os números que você colocou são inválidos!");
    }

    let resultado;

    if (operacao === "soma") {
      resultado = numeroUm + numeroDois;
    } else if (operacao === "subtracao") {
      resultado = numeroUm - numeroDois;
    } else if (operacao === "multiplicacao") {
      resultado = numeroUm * numeroDois;
    } else if (operacao === "divisao") {
      if (numeroDois === 0) return res.send("Não é possível dividir por 0 :(");
      resultado = numeroUm / numeroDois;
    } else {
      return res.send("Erro!!");
    }

    res.send(`Resultado: ${resultado}`);
  } catch (error) {
    res.status(500).send("Erro no servidor.");
  }
});

app.get("/operacao/:tipo", (req, res) => {
  const tipo = req.params.tipo;  
  const { numUm, numDois } = req.query; 

  const numeroUm = parseFloat(numUm);
  const numeroDois = parseFloat(numDois);

  if (isNaN(numeroUm) || isNaN(numeroDois)) {
    return res.send("Os números que você colocou são inválidos!");
  }

  let resultado;

  if (tipo === "soma") {
    resultado = numeroUm + numeroDois;
  } else if (tipo === "subtracao") {
    resultado = numeroUm - numeroDois;
  } else if (tipo === "multiplicacao") {
    resultado = numeroUm * numeroDois;
  } else if (tipo === "divisao") {
    if (numeroDois === 0) return res.send("Não pode dividir por 0!");
    resultado = numeroUm / numeroDois;
  } else {
    return res.send("Operação inválida!");
  }

  res.send(`Resultado: ${resultado}`);
});

//FINAL 
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});