const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let usuarios = [
  { id: 1, nombre: 'Teo', rol: 'Cloud Engineer' },
  { id: 2, nombre: 'Ana', rol: 'Developer' }
];

app.get('/usuarios', (req, res) => {
  res.json({ success: true, data: usuarios });
});

app.get('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }

  res.json({ success: true, data: usuario });
});

app.post('/usuarios', (req, res) => {
  const { nombre, rol } = req.body;

  const nuevo = {
    id: usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1,
    nombre,
    rol
  };

  usuarios.push(nuevo);

  res.status(201).json({ success: true, data: nuevo });
});

app.put('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }

  const { nombre, rol } = req.body;

  if (nombre) usuario.nombre = nombre;
  if (rol) usuario.rol = rol;

  res.json({
    success: true,
    message: 'Usuario actualizado correctamente',
    data: usuario
  });
});

app.delete('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }

  const eliminado = usuarios.splice(index, 1);

  res.json({
    success: true,
    message: 'Usuario eliminado correctamente',
    data: eliminado[0]
  });
});

app.listen(PORT, () => console.log(`API corriendo en http://localhost:${PORT}`));