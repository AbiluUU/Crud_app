<?php

namespace App\Http\Controllers;

use App\Models\Producto;
use Illuminate\Http\Request;

class ProductoController extends Controller
{
    // Listar todos los productos
    public function index()
    {
        return Producto::all();
    }

    // Crear un nuevo producto
    public function store(Request $request)
    {
        return Producto::create($request->all());
    }

    // Mostrar un producto específico
    public function show($id)
    {
        return Producto::findOrFail($id);
    }

    // Actualizar un producto
    public function update(Request $request, $id)
    {
        $producto = Producto::findOrFail($id);
        $producto->update($request->all());
        return $producto;
    }

    // Eliminar un producto
    public function destroy($id)
    {
        return Producto::destroy($id);
    }
}
