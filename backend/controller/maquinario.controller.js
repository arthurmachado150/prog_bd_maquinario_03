const Maquinario = require('../models/Maquinario')

const cadastrar = async (req,res)=>{
    const valores = req.body
    console.log(valores)

    let preco_final = 0.0

    if(valores.porte === 'pequeno'){
        preco_final = valores.preco_custo * 1.18
    }else if(valores.porte === 'medio'){
        preco_final = valores.preco_custo * 1.24
    }else if(valores.porte === 'grande'){
        preco_final = valores.preco_custo * 1.32
    }

    const valores2 = {
        nome: valores.nome,
        marca: valores.marca,
        porte: valores.porte,
        ano_fab: valores.ano_fab,
        preco_custo: valores.preco_custo,
        preco_final: preco_final
    }

    try{
        await Maquinario.create(valores2)
        res.status(201).json({message: 'Dados do maquinário cadastrados com sucesso!'})
    }catch(err){
        res.status(500).json({message: 'Não foi possível cadastrar os dados do maquinário!'})
        console.error('Não foi possível cadastrar os dados do maquinário!',err)
    }
}

module.exports = { cadastrar }