import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolacion',
  imports: [],
  templateUrl: './interpolacion.component.html',
  styleUrl: './interpolacion.component.css'
})
export class InterpolacionComponent {
title='interpolacion de datos hecho por carolina';
getSuma(n1:number,n2:number){
return n1+n2;
}
}
