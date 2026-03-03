module.exports = (sequelize, DataTypes) => {

    const cpu = sequelize.define("cpu", {
        avgClockMHz: {
            type: DataTypes.FLOAT,
            allowNull: false,
        }
    });

    return cpu;

};