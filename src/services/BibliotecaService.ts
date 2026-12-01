import { Libro } from '../models/Libro';

export class BibliotecaService {
  private libros: Libro[] = [];
  private siguienteId = 1;

  registrar(titulo: string, autor: string, anio: number): Libro {
    if (!titulo.trim() || !autor.trim()) {
      throw new Error('El título y el autor son obligatorios.');
    }
    if (!Number.isInteger(anio) || anio < 0) {
      throw new Error('El año debe ser un número entero válido.');
    }
    const libro: Libro = {
      id: this.siguienteId++,
      titulo: titulo.trim(),
      autor: autor.trim(),
      anio,
      disponible: true,
    };
    this.libros.push(libro);
    return libro;
  }

  listar(): Libro[] {
    return [...this.libros];
  }

  buscarPorTitulo(titulo: string): Libro[] {
    const termino = titulo.toLowerCase().trim();
    return this.libros.filter((libro) =>
      libro.titulo.toLowerCase().includes(termino),
    );
  }

  actualizar(id: number, datos: Partial<Omit<Libro, 'id'>>): Libro {
    const libro = this.obtenerPorId(id);
    if (datos.titulo !== undefined && !datos.titulo.trim()) {
      throw new Error('El título no puede estar vacío.');
    }
    if (datos.autor !== undefined && !datos.autor.trim()) {
      throw new Error('El autor no puede estar vacío.');
    }
    if (
      datos.anio !== undefined &&
      (!Number.isInteger(datos.anio) || datos.anio < 0)
    ) {
      throw new Error('El año debe ser un número entero válido.');
    }
    Object.assign(libro, datos);
    if (datos.titulo !== undefined) libro.titulo = datos.titulo.trim();
    if (datos.autor !== undefined) libro.autor = datos.autor.trim();
    return libro;
  }

  eliminar(id: number): boolean {
    const indice = this.libros.findIndex((libro) => libro.id === id);
    if (indice === -1) throw new Error('Libro no encontrado.');
    this.libros.splice(indice, 1);
    return true;
  }

  private obtenerPorId(id: number): Libro {
    const libro = this.libros.find((item) => item.id === id);
    if (!libro) throw new Error('Libro no encontrado.');
    return libro;
  }
}
