
import { Observable, Observer, Subject } from 'rxjs';

const observer : Observer<any> = {

    next: value => console.log('Siguiente [next]', value ),
    error: error => console.warn('error [obs]', error),
    complete: () => console.info('completado')

};

const intervalo$ = new Observable<number>( subs => {

  const intervalId =  setInterval(
    ()  => subs.next( Math.random() ), 1000
   );

   return () =>{
    
    clearInterval( intervalId )
    console.log('Intervalo destruido');
  } 
});


/**
 * 1- Casteo múltiple
 * 2- También es un observer
 * 3- Next, error y complete
 */
const subject$ = new Subject();

const subscription = intervalo$.subscribe( subject$ );
intervalo$.subscribe( subject$ );

const subs1 = subject$.subscribe( observer );
const subs2 = subject$.subscribe( observer );

setTimeout(() => {

  subject$.next(10);
  subject$.complete();
  subscription.unsubscribe();

}, 3500)