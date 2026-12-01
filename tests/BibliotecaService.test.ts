import { BibliotecaService } from '../src/services/BibliotecaService';

describe('BibliotecaService', () => {
  let biblioteca: BibliotecaService;

  beforeEach(() => {
    biblioteca = new BibliotecaService();
  });

  test('registra un libro y lo marca disponible', () => {
    const libro = biblioteca.registrar(
      'El Principito',
      'Antoine de Saint-Exupéry',
      1943,
    );
    expect(libro.id).toBe(1);
    expect(libro.disponible).toBe(true);
    expect(biblioteca.listar()).toHaveLength(1);
  });

  test('rechaza datos obligatorios vacíos', () => {
    expect(() => biblioteca.registrar(' ', 'Autor', 2000)).toThrow(
      'El título y el autor son obligatorios.',
    );
  });

  test('rechaza un año inválido', () => {
    expect(() => biblioteca.registrar('Libro', 'Autor', -5)).toThrow(
      'El año debe ser un número entero válido.',
    );
  });

  test('busca por título sin distinguir mayúsculas', () => {
    biblioteca.registrar('El Principito', 'Antoine de Saint-Exupéry', 1943);
    expect(biblioteca.buscarPorTitulo('principito')).toHaveLength(1);
  });

  test('actualiza un libro', () => {
    biblioteca.registrar('Libro', 'Autor', 2000);
    expect(biblioteca.actualizar(1, { titulo: 'Nuevo título' }).titulo).toBe(
      'Nuevo título',
    );
  });

  test('elimina un libro', () => {
    biblioteca.registrar('Libro', 'Autor', 2000);
    expect(biblioteca.eliminar(1)).toBe(true);
    expect(biblioteca.listar()).toHaveLength(0);
  });

  test('lanza error cuando no encuentra un libro', () => {
    expect(() => biblioteca.actualizar(99, { titulo: 'X' })).toThrow(
      'Libro no encontrado.',
    );
  });
});
