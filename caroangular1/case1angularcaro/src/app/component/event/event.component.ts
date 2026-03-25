import { Component } from '@angular/core';
import { InterpolacionComponent } from '../interpolacion/interpolacion.component';

@Component({
  selector: 'app-event',
  imports: [],
  templateUrl: './event.component.html',
  styleUrl: './event.component.css'
})
export class EventComponent {

  contador:number=0;
  contar(eventoClick:any){
    this.contador++;
    console.log(eventoClick);
  }
  cadena:string=''
setCadena(eventoinput:any){
  console.log(eventoinput);
 this.cadena=eventoinput.target.value
}
cadenachange:string=''
changeCadena(eventoChange:any){
  console.log(eventoChange);
 this.cadenachange=eventoChange.target.value
}
key:string=''
setKey(event:any){
  console.log(event);
 this.key=event.key;
 if(this.key.includes('ArrowRight')){
  this.correr();
}else{if(this.key.includes('ArrowLeft')){
  this.correratras();
}
}
}
x:number=0;
correr(){
  this.x++;
}
correratras(){
  this.x--;
}
 k:string='';
 setCarolinacoordenadas(event:any){
  console.log(event);
  this.k=event.key;
  if(event.key.includes('ArrowRight')){
    this.derecha();
  }
  if(event.key.includes('ArrowLeft')){
    this.izquierda();
  }
  if(event.key.includes('ArrowUp')){
    this.arriba();
  }
  if(event.key.includes('ArrowDown')){
    this.abajo();
  }
  else{
    if(!event.key.includes('ArrowRight') && !event.key.includes('ArrowLeft') && !event.key.includes('ArrowUp') && !event.key.includes('ArrowDown'))
    {this.paraatras();}

  }
  }
  a:number=0;
  derecha(){
    this.a++;
  }
  b:number=0;
  izquierda(){
    this.b++;
  }
  c:number=0;
  arriba(){
    this.c++;
  }
  d:number=0;
  abajo(){
    this.d++;
  }
  e:number=0;
  paraatras(){
    this.e--;
  }
}