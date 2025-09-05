import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';
import { NgIf, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    IonicModule,        // <-- ✅ This brings in all Ionic components
    HttpClientModule,   // <-- ✅ Needed for HttpClient
    NgIf,               // <-- ✅ Needed for *ngIf
    TitleCasePipe       // <-- ✅ Needed for | titlecase
  ],
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent implements OnInit {
  pokemonName: string | null = null;
  pokemonImage: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchPokemon();
  }

  fetchPokemon() {
    const url = 'https://pokeapi.co/api/v2/pokemon/pikachu';
    this.http.get<any>(url).subscribe({
      next: (data) => {
        this.pokemonName = data.name;
        this.pokemonImage = data.sprites.front_default;
        console.log('PokeAPI Response:', data);
      },
      error: (err) => console.error('Error fetching data:', err),
    });
  }
}
