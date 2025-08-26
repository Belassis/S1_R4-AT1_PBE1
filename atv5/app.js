const express = require('express');
const app = express();
const PORT = 8081;

app.get("/saudacao/:nome/:hora", (req, res) => {    
    try {
        let { nome, hora } = req.params; 
        hora = parseInt(hora); 
    
        if (hora == undefined || hora === "" || isNaN(hora) || nome == undefined || nome === "" || !isNaN(nome)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos`);
        } 
        
        if (hora < 0 || hora > 23) {
            return res.status(400).send(`Hora inválida`);
        }

        if (hora < 11) {
            return res.send(`Bom dia, ${nome}!`);
        } else if (hora < 19) {
            return res.send(`Boa tarde, ${nome}!`);
        } else {
            return res.send(`Boa noite, ${nome}!`);
        }
    } catch (error) {
        return res.status(500).send("Erro interno do servidor");
    }
});

// FINAL
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});