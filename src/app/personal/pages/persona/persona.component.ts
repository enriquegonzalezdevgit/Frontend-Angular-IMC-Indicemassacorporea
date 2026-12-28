import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs';
import { Persona } from '../../interfaces/personal';
import { PersonalService } from '../../services/personal.service';
import { calcularImc, ResultadoImc } from '../../utils/imc';

@Component({
  selector: 'app-persona',
  templateUrl: './persona.component.html',
  styles: [
    `
    img{
      width: 100%;
      border-radius: 5px;
    }
    `
  ]
})
export class PersonaComponent implements OnInit {

  persona!: Persona
  resultado!: ResultadoImc;

  constructor( private activatedRoute: ActivatedRoute,
              private personalService: PersonalService,
              private router: Router) { }

  ngOnInit(): void {

    this.activatedRoute.params
    .pipe(switchMap(({id}) => this.personalService.getPersonaById(id)))
    .subscribe( persona => {
      this.resultado = calcularImc(persona);
      this.persona = persona;
    });

  }

  regresar() {
    this.router.navigate(['/personal/listado']);
  }

  eliminar() {
    if (!confirm('Deseja deletar esta pessoa?')) return;
 
    this.activatedRoute.params
    .pipe(switchMap(({id}) => this.personalService.deletePersona(id)))
    .subscribe( resp => {
      this.regresar();
    });
  }

}
