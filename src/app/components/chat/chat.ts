import { Component } from '@angular/core';
import { Mensajechat } from "../../../models/chat";

@Component({
  selector: 'app-chat',
  imports: [],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat {
  nombre:string="michael leon"
  email:string="michael@gmail.com"
  mensajes: Mensajechat[] =[]
  cargandoHistorial=1
  manejoErrorimagen(){

  }
  cerrarSesion(){
    
  }
}
