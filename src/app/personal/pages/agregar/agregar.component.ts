import { Component, OnInit } from '@angular/core';
import { Persona } from '../../interfaces/personal';
import { PersonalService } from '../../services/personal.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-agregar',
  templateUrl: './agregar.component.html',
  styles: [
    `
    img {
      width: 100%;
      height: 50%;
    }
    `
  ]
})
export class AgregarComponent implements OnInit {

  persona: Persona = {
    nombre: '',
    edad: 0,
    peso: 0,
    altura: 0
  }

  error = '';

  constructor( private _personalService: PersonalService,
              private router: Router,
              private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.params['id'];
    if (id) {
      this._personalService.getPersonaById(id).subscribe({
        // A API guarda a altura em centímetros; o formulário usa metros
        next: persona => this.persona = { ...persona, altura: persona.altura / 100 },
        error: () => this.router.navigate(['/personal/listado'])
      });
    }
  }

  get valida(): boolean {
    const { nombre, edad, peso, altura } = this.persona;
    return !!nombre.trim() && edad > 0 && edad < 150 && peso >= 1 && peso < 700 && altura >= 0.3 && altura < 3;
  }

  guardar() {
    const persona = { ...this.persona, altura: Math.round(this.persona.altura * 100) };
    const peticion = persona.id
      ? this._personalService.actualizarPersona(persona)
      : this._personalService.salvarPersona(persona);

    this.error = '';
    peticion.subscribe({
      next: () => this.router.navigate(['/personal/listado']),
      error: () => this.error = 'Não foi possível salvar. Tente novamente.'
    });
  }

}
