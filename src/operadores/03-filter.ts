import { from, fromEvent } from 'rxjs';
import { filter, map } from 'rxjs/operators'

interface Personaje {
    tipo: string;
    nombre: string;
}

const personajes:Personaje[] = ( [
    {
        tipo: 'heroe',
        nombre: 'Batman'
    },
    {
        tipo: 'heroe',
        nombre: 'Robin'
    },
    {
        tipo: 'villano',
        nombre: 'Joker'
    },
]);

from( personajes ).pipe(
    filter(pers => pers.tipo !== 'heroe')
).subscribe( console.log )


const keyup$ = fromEvent<KeyboardEvent>( document, 'keyup').pipe(
    map(event => event.code ),
    filter( key => key === 'Enter')

)

keyup$.subscribe( console.log)