import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InterpolacionComponent } from "./component/interpolacion/interpolacion.component";
import { CommonModule } from '@angular/common';
import { NgforComponent } from './directivas/ngfor/ngfor.component';
import { EventComponent } from './component/event/event.component';
import { PropertyComponent } from './component/property/property.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule, InterpolacionComponent,NgforComponent,EventComponent,PropertyComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'case1angularcarolinazoppi';
}
