import { DataTypes, Model, Optional, BelongsToGetAssociationMixin } from 'sequelize';
import { sequelize } from '../config/database';
import Cliente from './Cliente';

interface FacturaAttributes {
  id: number;
  numero: string;
  fecha: Date;
  total: number;
  estado: 'pendiente' | 'pagada' | 'cancelada';
  clienteId: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface FacturaCreationAttributes extends Optional<FacturaAttributes, 'id'> {}

class Factura extends Model<FacturaAttributes, FacturaCreationAttributes> 
  implements FacturaAttributes {
  public id!: number;
  public numero!: string;
  public fecha!: Date;
  public total!: number;
  public estado!: 'pendiente' | 'pagada' | 'cancelada';
  public clienteId!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Método de asociación
  public getCliente!: BelongsToGetAssociationMixin<Cliente>;
}

Factura.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    numero: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: 'El número de factura es requerido' }
      }
    },
    fecha: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: { args: [0], msg: 'El total debe ser mayor a 0' }
      }
    },
    estado: {
      type: DataTypes.ENUM('pendiente', 'pagada', 'cancelada'),
      allowNull: false,
      defaultValue: 'pendiente'
    },
    clienteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'clientes',
        key: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE'
    }
  },
  {
    sequelize,
    tableName: 'facturas',
    timestamps: true
  }
);

export default Factura;