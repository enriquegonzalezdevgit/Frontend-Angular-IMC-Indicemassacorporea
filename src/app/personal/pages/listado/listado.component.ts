import { Component, OnInit } from '@angular/core';
import { PersonalService } from '../../services/personal.service';
import { Persona } from '../../interfaces/personal';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.component.html',
  styles: [
  ]
})
export class ListadoComponent implements OnInit {

  personal: Persona[] = [];
  error = '';

  constructor( private _personalService: PersonalService,
              private router: Router) { }

  ngOnInit(): void {

    this._personalService.getPersonal().subscribe({
      next: personas => this.personal = personas.reverse(),
      error: () => this.error = 'Não foi possível conectar com o servidor.'
    });

  }

  crearNuevoUsuario() {
        this.router.navigate(['/personal/agregar']);
  }

}
