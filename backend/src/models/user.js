const {DataTypes} = require('sequelize')

const sequelize = require('../config/database')

const User = sequelize.define("User",{

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    tipo: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "user"
    }
},
    {tableName: 'users' 

});

sequelize.sync({ alter: true })

module.exports = User;