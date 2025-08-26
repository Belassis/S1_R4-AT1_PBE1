const express = require('express');
const app = express();
const PORT = 8081;

app.get("/ano/:ano", (req, res) => {
  try {
    const ano = req.params.ano;
    const anoNumero = parseInt(ano);

    if (!ano || isNaN(anoNumero)) {
      return res.status(400).send(`O número que você digitou é inválido`);
    }

    if ((anoNumero % 400 === 0) || (anoNumero % 4 === 0 && anoNumero % 100 !== 0)) {
      return res.send(`O ano ${anoNumero} é bissexto.`);
    } else {
      return res.send(`O ano ${anoNumero} não é bissexto.`);
    }

  } catch (error) {
    console.error("Erro capturado:", error);
    res.status(500).send("Erro interno no servidor!");
  }
});

// FINAL
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
