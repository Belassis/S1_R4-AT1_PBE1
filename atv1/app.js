const express = require('express');
const app = express();
const PORT = 8081;

app.get("/soma/:numUm/:numDois", (req, res) => {
  try {
    const { numUm } = req.params;
    const { numDois } = req.params;
    const resultado = parseFloat(numUm) + parseFloat(numDois);

    if (numUm, numDois == undefined || numDois, numUm == "" || isNaN(numDois, numUm)) {
      return res.status(400).send(`Os números que você digitou são inválidos`);
    }

    res.send(`<h1>O resultado da sua conta é: ${resultado}!<h1>`);

  } catch (error) {
    console.error("Erro capturado:", error);
    res.status(500).send("Erro interno no servidor!");
  }
});

app.get("/subtracao/:numUm/:numDois", (req, res) => {
  try {
    const { numUm } = req.params;
    const { numDois } = req.params;
    const resultado = parseFloat(numUm) - parseFloat(numDois);

    if (numUm, numDois == undefined || numDois, numUm == "" || isNaN(numDois, numUm)) {
      return res.status(400).send(`Os números que você digitou são inválidos`);
    }

    res.send(`<h1>O resultado da sua conta é: ${resultado}!<h1>`);
  } catch (error) {
    console.error("Erro capturado:", error);
    res.status(500).send("Erro interno no servidor!");
  }
});

app.get("/divisao/:numUm/:numDois", (req, res) => {
  try {
    const { numUm } = req.params;
    const { numDois } = req.params;
    const resultado = parseFloat(numUm) / parseFloat(numDois);

    if (numUm, numDois == undefined || numDois, numUm == "" || isNaN(numDois, numUm)) {
      return res.status(400).send(`Os números que você digitou são inválidos`);
    }

    res.send(`<h1>O resultado da sua conta é: ${resultado}!<h1>`);
  } catch (error) {
    console.error("Erro capturado:", error);
    res.status(500).send("Erro interno no servidor!");
  }
});

app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
  try {
    const { numUm } = req.params;
    const { numDois } = req.params;
    const resultado = parseFloat(numUm) * parseFloat(numDois);

    if (numUm, numDois == undefined || numDois, numUm == "" || isNaN(numDois, numUm)) {
      return res.status(400).send(`Os números que você digitou são inválidos`);
    }

    res.send(`<h1>O resultado da sua conta é: ${resultado}!<h1>`);
  } catch (error) {
    console.error("Erro capturado:", error);
    res.status(500).send("Erro interno no servidor!");
  }
});

// FINAL
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});