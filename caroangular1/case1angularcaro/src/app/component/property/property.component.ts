import { Component } from '@angular/core';

@Component({
  selector: 'app-property',
  imports: [],
  templateUrl: './property.component.html',
  styleUrl: './property.component.css'
})
export class PropertyComponent {
   imgurl:string="/carolinavestidorosa.jpg";
    producto={
    id:1,
    slug:"notebook-asus",
    url:"yo pelinaranja.jpg",
    width:100
   }
  color:string='red'
}
