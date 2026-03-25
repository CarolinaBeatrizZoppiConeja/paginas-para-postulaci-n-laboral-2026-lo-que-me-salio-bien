import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ngfor',
  imports: [CommonModule],
  templateUrl: './ngfor.component.html',
  styleUrl: './ngfor.component.css'
})
export class NgforComponent {
estudiantes=[
  {id:1, nombre:'gabriel'},
  {id:2, nombre:'nicanor'},
  {id:3, nombre:'soledad'},
  {id:4, nombre:'carolina'},
  {id:5, nombre:'lilian'},
  {id:6, nombre:'rafael'},
  {id:7, nombre:'ana'},
  {id:8, nombre:'yasmin'},
  ]
  color='red'
}
