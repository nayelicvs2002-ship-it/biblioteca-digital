import { BibliotecaService } from './services/BibliotecaService';

const biblioteca = new BibliotecaService();

biblioteca.registrar('Cien años de soledad', 'Gabriel García Márquez', 1967);
biblioteca.registrar('Don Quijote de la Mancha', 'Miguel de Cervantes', 1605);

console.log('=== Biblioteca Digital ===');
console.log(biblioteca.listar());
console.log('Búsqueda:', biblioteca.buscarPorTitulo('cien años'));
