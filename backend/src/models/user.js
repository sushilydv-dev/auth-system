import sequelize from "../config/db.js";
import { DataTypes } from "sequelize"
const User = sequelize.define("user",{
    id:{
        type:DataTypes.UUID,
        defaultValue:DataTypes.UUIDV4,
        primaryKey:true
    },
    name:{
        type:DataTypes.STRING(255),
        allowNull:false,
    },
    email:{
        type:DataTypes.STRING(255),
        allowNull:false,
        unique:true,
        validate:{
            isEmail:true
        }
    },
    password:{
        type:DataTypes.STRING(255),
        allowNull:false,
    }

},{
    timestamps:false,
})
export default User