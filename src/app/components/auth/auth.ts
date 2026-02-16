import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-auth',
  imports: [],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  auntenticando = false;
  mensajeError = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  //funcion que revisa si el usuario esta autenticado - asincrona
  async IniciarSesionConGoogle(): Promise<void> {
    this.auntenticando = true;
    this.mensajeError = '';

    try {
      //vamos a simular un usuario autenticado
      let usuario = null;
      usuario = await new Promise((resolve) => {
        setTimeout(() => resolve({ nombre: 'usuario de prueba' }), 1000);
      });
      if (usuario) {
        await this.router.navigate(['/chat']);
      } else {
        this.mensajeError = 'Usuario no autenticado';
        console.error('error al autenticar try');
      }
    } catch (error: any) {
      //validacion de algun posible error
      if (error.code === 'auth/popup-closed-by-user') {
        console.error('error: cerraste la ventana emergente');
      } else if (error.code === 'auth/popup-blocked') {
        console.error('el navegador bloqueo la ventana emergente');
      } else if (error.code === 'auth/network-request-failed') {
        console.error('problemas con la conexion');
      }
    }finally{
      this.auntenticando = false
    }
  }
  /*verificar que si el usuario ya esta autenticado y redirigirle a la pagina de chat*/
  /*ngOnInit(){
    this.router.navigate(['/chat']);

  }*/
}

