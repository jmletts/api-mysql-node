const API_URL = 'http://localhost:3000/api/clientes';
let editingId = null;

// Cargar clientes al iniciar
document.addEventListener('DOMContentLoaded', () => {
    cargarClientes();
});

// Manejar envío del formulario
document.getElementById('clienteForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const cliente = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        telefono: document.getElementById('telefono').value,
        direccion: document.getElementById('direccion').value
    };
    
    try {
        if (editingId) {
            await actualizarCliente(editingId, cliente);
        } else {
            await crearCliente(cliente);
        }
        
        limpiarFormulario();
        cargarClientes();
    } catch (error) {
        mostrarAlerta('Error al guardar el cliente', 'error');
    }
});

// Botón cancelar
document.getElementById('cancelBtn').addEventListener('click', () => {
    limpiarFormulario();
});

// Cargar todos los clientes
async function cargarClientes() {
    try {
        const response = await fetch(API_URL);
        const clientes = await response.json();
        
        const tbody = document.getElementById('clientesBody');
        
        if (clientes.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-state">
                        <div>
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
                            </svg>
                            <p>No hay clientes registrados</p>
                        </div>
                    </td>
                </tr>
            `;
        } else {
            tbody.innerHTML = clientes.map(cliente => `
                <tr>
                    <td>${cliente.id}</td>
                    <td>${cliente.nombre}</td>
                    <td>${cliente.email}</td>
                    <td>${cliente.telefono || '-'}</td>
                    <td>${cliente.direccion || '-'}</td>
                    <td>
                        <div class="actions">
                            <button class="btn-edit" onclick="editarCliente(${cliente.id})">✏️ Editar</button>
                            <button class="btn-delete" onclick="eliminarCliente(${cliente.id})">🗑️ Eliminar</button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }
    } catch (error) {
        console.error('Error al cargar clientes:', error);
        mostrarAlerta('Error al cargar los clientes', 'error');
    }
}

// Crear cliente
async function crearCliente(cliente) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(cliente)
    });
    
    if (!response.ok) {
        throw new Error('Error al crear cliente');
    }
    
    mostrarAlerta('Cliente creado exitosamente', 'success');
}

// Editar cliente
async function editarCliente(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const cliente = await response.json();
        
        document.getElementById('nombre').value = cliente.nombre;
        document.getElementById('email').value = cliente.email;
        document.getElementById('telefono').value = cliente.telefono || '';
        document.getElementById('direccion').value = cliente.direccion || '';
        
        editingId = id;
        document.getElementById('form-title').textContent = '✏️ Editar Cliente';
        document.getElementById('submitBtn').textContent = 'Actualizar Cliente';
        document.getElementById('cancelBtn').style.display = 'block';
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        mostrarAlerta('Error al cargar el cliente', 'error');
    }
}

// Actualizar cliente
async function actualizarCliente(id, cliente) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(cliente)
    });
    
    if (!response.ok) {
        throw new Error('Error al actualizar cliente');
    }
    
    mostrarAlerta('Cliente actualizado exitosamente', 'success');
}

// Eliminar cliente
async function eliminarCliente(id) {
    if (!confirm('¿Estás seguro de eliminar este cliente?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Error al eliminar cliente');
        }
        
        mostrarAlerta('Cliente eliminado exitosamente', 'success');
        cargarClientes();
    } catch (error) {
        mostrarAlerta('Error al eliminar el cliente', 'error');
    }
}

// Limpiar formulario
function limpiarFormulario() {
    document.getElementById('clienteForm').reset();
    editingId = null;
    document.getElementById('form-title').textContent = '➕ Agregar Cliente';
    document.getElementById('submitBtn').textContent = 'Guardar Cliente';
    document.getElementById('cancelBtn').style.display = 'none';
}

// Mostrar alertas
function mostrarAlerta(mensaje, tipo) {
    const alertContainer = document.getElementById('alert-container');
    const alertClass = tipo === 'success' ? 'alert-success' : 'alert-error';
    
    alertContainer.innerHTML = `
        <div class="alert ${alertClass}">
            ${mensaje}
        </div>
    `;
    
    setTimeout(() => {
        alertContainer.innerHTML = '';
    }, 3000);
}