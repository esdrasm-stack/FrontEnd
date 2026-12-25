const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('db_Atividade_PG', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
});

const Produtos = sequelize.define('Produtos', {
    id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    lote: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
   

    validade: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },


    categoria: {
        type: DataTypes.STRING,
        allowNull: false
    },


    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

});

const Clientes = sequelize.define('Clientes', {
    id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: false
    },

    telefone: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: false
    },

    FormaDePagamento: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    endereco: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: false
    }

});

const app = express();
app.use(cors());
app.use(express.json());

const port = 3000;

app.get('/', (req, res) => {
    res.send('API de Produtos e Clientes funcionando');
});


app.get('/Produtos', async (req, res) => {
        const produtos = await Produtos.findAll();
        res.json(produtos);
}
);

app.post('/Produtos', async (req, res) => {
    try {
        const { nome, lote, validade, categoria, quantidade } = req.body;
        const produto = await Produtos.create({ 
            nome, 
            lote, 
            validade, 
            categoria,
            quantidade 
            });
        res.status(201).json(produto);
    } catch (err) {
        console.error('Erro ao criar produto:', err);
        res.status(400).json({ err: 'Erro, produto já existe' });
    }
});


app.get('/Clientes', async (req, res) => {
    const clientes = await Clientes.findAll();
    res.json(clientes);
});

app.post('/Clientes', async (req, res) => {
    try {
        const { nome, email, telefone, FormaDePagamento, endereco } = req.body;
        const cliente = await Clientes.create({ 
            nome, 
            email, 
            telefone, 
            FormaDePagamento, 
            endereco 
        });

        res.status(201).json(cliente);
    }catch (err) {
        console.error('Cliente já cadastrado:', err);
        res.status(400).json({ err:'Erro, cliente já cadastrado' });
    }
});

sequelize.sync().then(() => {
    app.listen(port, () => {
        console.log(`🚀API rodando em http://localhost:${port}`);
        console.log('🚀Conectado ao banco de dados MySQL.');
    });
}).catch(err => {
    console.error('Não foi possível conectar ao banco de dados:', err);
});