import { debounceTime, fromEvent, map, mergeAll, Observable, pluck } from "rxjs";
import { ajax } from "rxjs/ajax";
import { GithubUser } from "../interfaces/github-user.interface";

//  Referenciaas
const body = document.querySelector("body");
const textInput = document.createElement("input");
const orderlist = document.createElement("ol");

body.append(textInput, orderlist);

// Helpers

const mostrarUsuarios = (( usuarios: GithubUser[]) => {

    console.log(usuarios);
    orderlist.innerHTML = '';

    for( const usuario of usuarios ){
        const li = document.createElement('li');
        const img = document.createElement('img');
        img.src = usuario.avatar_url;

        const anchor = document.createElement('a');
        anchor.href = usuario.html_url;
        anchor.text = 'Ver página';
        anchor.target = '_blank';

        li.append(img);
        li.append(usuario.login + ' ');
        li.append( anchor );

        orderlist.append(li)
        
        
    }
})

// Streams

const input$ = fromEvent(textInput, "keyup");

input$.pipe(
    debounceTime<any>(500),
    pluck('target', 'value'),
    map<string, Observable<any>>( texto => ajax.getJSON(
        `https://api.github.com/search/users?q=${texto}`,
    )),
    mergeAll(),
    pluck('items')
).subscribe( mostrarUsuarios );
