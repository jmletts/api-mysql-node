import { DataTypes, Model, Optional, HasManyGetAssociationsMixin, HasManyAddAssociationMixin, HasManyCountAssociationsMixin } from 'sequelize';
import { sequelize } from '../config/database';

interface ClienteAttributes {
  id: number;
  nombre: string;
  email: string;
  telefono?: string;
  direccion?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ClienteCreationAttributes extends Optional<ClienteAttributes, 'id'> {}

class Cliente extends Model<ClienteAttributes, ClienteCreationAttributes> 
  implements ClienteAttributes {
  public id!: number;
  public nombre!: string;
  public email!: string;
  public telefono?: string;
  public direccion?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Métodos de asociación
  public getFacturas!: HasManyGetAssociationsMixin<any>;
  public addFactura!: HasManyAddAssociationMixin<any, number>;
  public countFacturas!: HasManyCountAssociationsMixin;
}

Cliente.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'El nombre es requerido' }
      }
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: { msg: 'Debe ser un email válido' },
        notEmpty: { msg: 'El email es requerido' }
      }
    },
    telefono: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    direccion: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  },
  {
    sequelize,
    tableName: 'clientes',
    timestamps: true
  }
);

export default Cliente;