const express = require("express");
const app = express();
const PORT = 8081;

app.get("/imc", (req, res)=>{
  const peso = parseFloat(req.query.peso);
  const altura = parseFloat(req.query.altura);

  if (isNaN(peso) || isNaN(altura) || altura <= 0){
    return res.send("OS valores que você colocou são inválidos");
  }

  const imc= peso / (altura*altura);
  let resultado;
  if (imc < 18.5) {
    resultado = "Baixo peso";
  } else if (imc >= 18.5 && imc < 25){
    resultado = "Peso normal";
  } else if (imc >= 25 && imc < 30){
    resultado = "Sobrepeso";
  } else {
    resultado = "Obesidade";
  }

  res.send(`Seu IMC é de: ${imc.toFixed(2)} -${resultado}`);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});