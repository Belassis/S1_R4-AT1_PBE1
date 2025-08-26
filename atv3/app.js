const express = require(express);
const app = express();
const PORT = 8081;

app.get("/operacao/:tipo", (req, res) => {

    try {


        const numUm = parseFloat(req.query.numUm);
        const numDois = parseFloat(req.query.numDois);
        const tipo = req.params.tipo;

        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`Os campos obrigatórios não preenchidos`);

        }

        let resultado = 0;

        switch (tipo) {
            case "soma":
                resultado = numUm + numDois;
                break;
            case "divisao":
                if (numDois == 0) {
                    return res.status(400).send(`Não é possível dividir por 0!`);
                } else
                resultado = numUm/numDois    
                break;
            case "subtracao":
                resultado = numUm-numDois
                break;
            case "multiplicacao":
                resultado = numUm*numDois
                break;


            default:
                return res.status(400).send(`Conta inválida`);
        }
        res.send(`O resultado desse cálculo é ${resultado}`);

    } catch (error) {
        console.error("Erro capturado:", error);
        res.status(500).send(`erro interno do servidor`);
    }


});

//FINAL
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)

})