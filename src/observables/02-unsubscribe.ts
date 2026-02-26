
import { Observable, Observer } from 'rxjs';

const observer : Observer<number> = {

    next: value => console.log('Siguiente [next]', value ),
    error: error => console.warn('error [obs]', error),
    complete: () => console.info('completado')

};

const intervalo$ = new Observable<number>( subscriber => {
    // Crear Contador 
    let count = 0;

const interval =  setInterval(() => {
        // Cada Segundo 
        count++;
        subscriber.next(count);

        console.log(count);

    }, 1000);

    setTimeout(() => {
        subscriber.complete();
    }, 2500);

    return () => {
        clearInterval(interval);
        console.log('Intervalo destruido');
    }

});

const subs1 =  intervalo$.subscribe( observer );
const subs2 =  intervalo$.subscribe( observer );
const subs3 =  intervalo$.subscribe( observer );

subs1.add(subs2);
subs1.add(subs3)

setTimeout(() => {

    subs1.unsubscribe();

    console.log('Completado el timeout');

}, 6000);