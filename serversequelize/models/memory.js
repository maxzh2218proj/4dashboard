module.exports = (sequelize, DataTypes) => {

    const memory = sequelize.define("memory", {
        showFreeMemory: {
            type: DataTypes.FLOAT,
            allowNull: false,
        },
        showTotalMemory: {
            type: DataTypes.FLOAT,
            allowNull: false,
        },
        memoryUsage: {
            type: DataTypes.FLOAT,
            allowNull: false,
        },
    });

    return memory;

};