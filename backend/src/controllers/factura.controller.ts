import { Request, Response } from 'express';
import Cliente from '../models/Cliente';
import Factura from '../models/Factura';

export const obtenerFacturas = async (req: Request, res: Response) => {
  try {
    const facturas = await Factura.findAll({
      include: [{
        model: Cliente,
        as: 'cliente'
      }],
      order: [['fecha', 'DESC']]
    });
    res.json(facturas);
  } catch (error) {
    res.status(500).json({ 
      message: 'Error al obtener facturas', 
      error: error instanceof Error ? error.message : 'Error desconocido' 
    });
  }
};

export const obtenerFacturasPorCliente = async (req: Request, res: Response) => {
  try {
    const { clienteId } = req.params;
    const facturas = await Factura.findAll({
      where: { clienteId },
      include: [{
        model: Cliente,
        as: 'cliente'
      }],
      order: [['fecha', 'DESC']]
    });
    res.json(facturas);
  } catch (error) {
    res.status(500).json({ 
      message: 'Error al obtener facturas', 
      error: error instanceof Error ? error.message : 'Error desconocido' 
    });
  }
};

export const crearFactura = async (req: Request, res: Response) => {
  try {
    const { numero, fecha, total, estado, clienteId } = req.body;
    
    // Verificar que el cliente existe
    const cliente = await Cliente.findByPk(clienteId);
    if (!cliente) {
      return res.status(404).json({ message: 'Cliente no encontrado' });
    }
    
    const factura = await Factura.create({
      numero,
      fecha,
      total,
      estado,
      clienteId
    });
    
    // Cargar la relación para devolver el objeto completo
    await factura.reload({
      include: [{
        model: Cliente,
        as: 'cliente'
      }]
    });
    
    res.status(201).json(factura);
  } catch (error: any) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        message: 'Error de validación', 
        errors: error.errors.map((e: any) => e.message) 
      });
    }
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ 
        message: 'El número de factura ya existe' 
      });
    }
    res.status(500).json({ 
      message: 'Error al crear factura', 
      error: error.message 
    });
  }
};

export const actualizarFactura = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { numero, fecha, total, estado, clienteId } = req.body;
    
    const factura = await Factura.findByPk(id);
    
    if (!factura) {
      return res.status(404).json({ message: 'Factura no encontrada' });
    }
    
    await factura.update({
      numero,
      fecha,
      total,
      estado,
      clienteId
    });
    
    await factura.reload({
      include: [{
        model: Cliente,
        as: 'cliente'
      }]
    });
    
    res.json(factura);
  } catch (error: any) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        message: 'Error de validación', 
        errors: error.errors.map((e: any) => e.message) 
      });
    }
    res.status(500).json({ 
      message: 'Error al actualizar factura', 
      error: error.message 
    });
  }
};

export const eliminarFactura = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const factura = await Factura.findByPk(id);
    
    if (!factura) {
      return res.status(404).json({ message: 'Factura no encontrada' });
    }
    
    await factura.destroy();
    
    res.json({ message: 'Factura eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error al eliminar factura', 
      error: error instanceof Error ? error.message : 'Error desconocido' 
    });
  }
};