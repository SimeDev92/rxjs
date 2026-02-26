import { fromEvent, map, tap } from "rxjs";

const texto = document.createElement('div');

texto.innerHTML = `
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vulputate aliquet leo, eu dignissim lorem ultrices ac. Nulla at consequat orci. Duis molestie eleifend quam ac convallis. Donec dapibus urna eget dolor volutpat porttitor. Sed sed viverra elit, et iaculis sem. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas eu ipsum metus. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Quisque tristique odio ac ipsum tristique, eu volutpat neque suscipit. Donec luctus blandit felis at posuere. Integer fermentum nisi ac lacus sagittis porttitor. Pellentesque ipsum enim, aliquet volutpat lectus nec, sollicitudin tempor nunc. Phasellus laoreet, orci a malesuada egestas, ipsum felis fermentum urna, vel auctor libero neque sed arcu. Phasellus a sem pellentesque, tempus lacus sed, commodo ipsum. Proin tristique venenatis purus non interdum.
<br/><br/>
Morbi dapibus lobortis magna, et hendrerit ante semper eget. Nam quis pretium quam. Aenean egestas nibh id odio condimentum, eget vestibulum lectus auctor. Suspendisse potenti. Praesent libero augue, elementum vel feugiat eu, sagittis at orci. Aenean vehicula turpis et risus sagittis facilisis. Sed eget metus finibus, porta odio non, congue elit. Nulla eu porta nisl. Etiam urna enim, finibus eget libero eget, condimentum congue elit. Praesent egestas urna non mauris porttitor, non venenatis quam lobortis. Sed ornare pretium tellus vitae ultricies. Morbi suscipit sapien quis ante suscipit, id mattis ante gravida. Duis sagittis vitae quam non semper. Etiam rutrum tortor in tempus luctus.
<br/><br/>
Cras ullamcorper tellus vitae semper ullamcorper. Quisque bibendum neque lorem, ut suscipit felis molestie nec. Donec faucibus varius magna, quis vehicula turpis vehicula id. Fusce efficitur facilisis odio eget elementum. Morbi ornare erat ut sem tempus, et bibendum augue gravida. Quisque bibendum condimentum laoreet. Praesent vitae dictum diam. Etiam eget enim enim. Proin ac sem at mauris tempus suscipit. Ut eu massa ac nisl gravida dapibus. Duis placerat placerat augue id euismod. Donec feugiat, nunc id ultrices rhoncus, leo orci consectetur nisi, quis malesuada ante nisi ut eros. Duis blandit interdum orci, et tempus dolor aliquam nec. Maecenas turpis erat, molestie et neque quis, congue cursus leo.
<br/><br/>
Curabitur placerat posuere bibendum. Morbi maximus ligula non augue dictum, quis elementum velit aliquet. Vivamus id lorem ipsum. Proin venenatis imperdiet commodo. Aliquam erat nunc, luctus quis aliquet sed, convallis ac quam. Nullam iaculis est turpis, quis laoreet arcu pellentesque at. Quisque eget lacinia augue, ut lobortis elit. Nulla malesuada accumsan est, ut placerat quam posuere at. Sed fermentum lacus tellus, in iaculis nisl sollicitudin sed. Etiam id diam et est accumsan pulvinar eu et elit. Maecenas mollis maximus sollicitudin. Sed iaculis leo sed porttitor facilisis. Suspendisse nec lacinia metus. Praesent ultricies leo eu nisi fringilla blandit. Nam molestie metus vitae ipsum porttitor bibendum.
<br/><br/>
Phasellus efficitur lectus efficitur, auctor est id, pellentesque ante. Sed pretium nulla quis nisi pretium semper. Etiam eget metus et nisl tincidunt ullamcorper eu at purus. Vivamus scelerisque cursus lacus eget pulvinar. Morbi feugiat pretium tempus. Ut suscipit massa diam, quis elementum lacus ullamcorper tempus. Nullam gravida quam sit amet sapien malesuada ultrices. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc arcu nibh, pharetra id purus vel, consequat consequat elit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Quisque sit amet ante dictum, maximus ante nec, bibendum odio. 
`;


const body = document.querySelector('body');

body.append(texto);

const progressBar = document.createElement('div');

progressBar.setAttribute('class', 'progress-bar');
body.append(progressBar);

// function que haga el cálculo
const calcularPorcentajeScroll = ( event ) => {

    const { 
        scrollTop,
        scrollHeight,
        clientHeight    

    } = event.target.documentElement;

   return ( scrollTop / ( scrollHeight - clientHeight ) ) * 100;

};

// streams
const scroll$ = fromEvent( document, 'scroll');
scroll$.subscribe( console.log);

const progress$ = scroll$.pipe(

    map( calcularPorcentajeScroll ),
    tap( console.log)
    
);

progress$.subscribe( porcentaje => {
    progressBar.style.width = `${porcentaje}%`
})