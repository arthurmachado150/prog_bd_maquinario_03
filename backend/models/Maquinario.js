const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Maquinario = db.define('maquinario', {
    codMaquinario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    marca: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    porte: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    ano_fab: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    preco_custo: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    preco_final: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
},{
    timestamps: false
})

module.exports = Maquinario