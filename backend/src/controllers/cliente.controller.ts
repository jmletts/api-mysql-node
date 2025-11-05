import { Request, Response } from 'express';
import Cliente from '../models/Cliente';
import Factura from '../models/Factura';

export const obtenerClientes = async (req: Request, res: Response) => {
  try {
    const clientes = await Cliente.findAll({
      include: [{
        model: Factura,
        as: 'facturas'
      }],
      order: [['createdAt', 'DESC']]
    });
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ 
      message: 'Error al obtener clientes', 
      error: error instanceof Error ? error.message : 'Error desconocido' 
    });
  }
};

export const obtenerClientePorId = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const cliente = await Cliente.findByPk(id, {
      include: [{
        model: Factura,
        as: 'facturas'
      }]
    });
    
    if (!cliente) {
      return res.status(404).json({ message: 'Cliente no encontrado' });
    }
    
    res.json(cliente);
  } catch (error) {
    res.status(500).json({ 
      message: 'Error al obtener cliente', 
      error: error instanceof Error ? error.message : 'Error desconocido' 
    });
  }
};

export const crearCliente = async (req: Request, res: Response) => {
  try {
    const { nombre, email, telefono, direccion } = req.body;
    
    const cliente = await Cliente.create({
      nombre,
      email,
      telefono,
      direccion
    });
    
    res.status(201).json(cliente);
  } catch (error: any) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        message: 'Error de validación', 
        errors: error.errors.map((e: any) => e.message) 
      });
    }
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ 
        message: 'El email ya está registrado' 
      });
    }
    res.status(500).json({ 
      message: 'Error al crear cliente', 
      error: error.message 
    });
  }
};

export const actualizarCliente = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { nombre, email, telefono, direccion } = req.body;
    
    const cliente = await Cliente.findByPk(id);
    
    if (!cliente) {
      return res.status(404).json({ message: 'Cliente no encontrado' });
    }
    
    await cliente.update({
      nombre,
      email,
      telefono,
      direccion
    });
    
    res.json(cliente);
  } catch (error: any) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        message: 'Error de validación', 
        errors: error.errors.map((e: any) => e.message) 
      });
    }
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ 
        message: 'El email ya está registrado' 
      });
    }
    res.status(500).json({ 
      message: 'Error al actualizar cliente', 
      error: error.message 
    });
  }
};

export const eliminarCliente = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const cliente = await Cliente.findByPk(id);
    
    if (!cliente) {
      return res.status(404).json({ message: 'Cliente no encontrado' });
    }
    
    await cliente.destroy();
    
    res.json({ message: 'Cliente eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error al eliminar cliente', 
      error: error instanceof Error ? error.message : 'Error desconocido' 
    });
  }
};