import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Banner } from './components/banner/banner';
import { Form } from './components/form/form';
import { Titulaciones } from './components/titulaciones/titulaciones';
import { Conoce } from './components/conoce/conoce';
import { Perfil } from './components/perfil/perfil';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    Header, 
    Banner, 
    Form, 
    Titulaciones, 
    Conoce, 
    Perfil, 
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-version');
}
