import { Router } from "express";

import { obtenerFacturasPorCliente, obtenerFacturas, crearFactura, actualizarFactura, eliminarFactura} from "../controllers/factura.controller";

const router = Router();

router.get("/", obtenerFacturas);
router.get("/cliente/:clienteId", obtenerFacturasPorCliente);
router.post("/", crearFactura);
router.put("/:id", actualizarFactura);
router.delete("/:id", eliminarFactura);

export default router;
