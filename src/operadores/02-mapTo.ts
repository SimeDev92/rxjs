import { fromEvent, range } from 'rxjs';
import { map, mapTo, pluck } from 'rxjs/operators';

// range(1,5).pipe(

//     map<number, string>( val => (val * 10).toString()) 
// )
// .subscribe(  console.log);

const keyup$ = fromEvent<KeyboardEvent>( document, 'keyup');

const keyupCode$ = keyup$.pipe(
    map( event => event.code )
);

const keyupMapTo$ = keyup$.pipe(
    mapTo('Tecla presionada')
);

keyupCode$.subscribe( code  => console.log('map', code ));
keyupMapTo$.subscribe( code  => console.log('MapTo', code ));
