import { Observable, Observer } from 'rxjs';

const observer : Observer<any> = {

    next: value => console.log('Siguiente [next]', value ),
    error: error => console.warn('error [obs]', error),
    complete: () => console.info('completado [ obs ]')

}

// const obs$ = Observable.create()

const obs$ = new Observable<string>( subs => {

subs.next('HOliii');
subs.next('Mundo');

// Forzar un error

const a = undefined; 

a.nombre = 'Fernando';

subs.complete();

subs.next('Trulimero');
subs.next('Trulichina');

});

 obs$.subscribe( observer );


// obs$.subscribe( 

//     valor => console.log('next', valor),
//     error => console.error('error', error),
//     () => console.info('Completado')

// ); 

