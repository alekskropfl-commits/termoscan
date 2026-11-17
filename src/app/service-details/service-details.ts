import { Component, computed, input } from '@angular/core';
import { BookBtn } from '../home/home-service-container/service-card/book-btn/book-btn';
import { ServiceDescription } from './service-description/service-description';
import { ServiceImageContainer } from './service-image-container/service-image-container';

@Component({
  selector: 'app-service-details',
  imports: [BookBtn, ServiceDescription, ServiceImageContainer],
  templateUrl: './service-details.html',
  styleUrl: './service-details.scss',
})
export class ServiceDetails {
  id = input('travnik');

  travnik = {
    name: 'Pregled travnika pred košnjo',
    price: 'od 10 € / ha',
    description: 'Pred košnjo s termalno kamero preletimo travnik in označimo mesta, kjer se skrivajo srnjački, zajci in gnezda. Takoj po preletu dobite lokacije živali, da jih lahko varno umaknete.',
  };

  gozd = {
    name: 'Pregled gozda pred lovom',
    price: 'od 15 € / ha',
    description: 'Pregledamo revir in pokažemo, kje in koliko divjadi je na območju. Pomagamo tudi pri iskanju obstreljene divjadi, ki se skrije v gosto podrast.',
  };

  zivali = {
    name: 'Iskanje pobeglih živali',
    price: 'od 60 € / uro',
    description: 'Termalna kamera najde psa, konja ali govedo tudi v temi, v gozdu ali v visokem rastju. Na teren pridemo čim prej po klicu.',
  };

  objekti = {
    name: 'Pregled strehe in objekta',
    price: 'po dogovoru',
    description: 'Termalni posnetek strehe in sten pokaže, kje hiša izgublja toploto. Poročilo vam pomaga pri odločitvi, kje izboljšati izolacijo.',
  };

  service = computed(() => {
    if (this.id() === 'gozd') {
      return this.gozd;
    }
    if (this.id() === 'zivali') {
      return this.zivali;
    }
    if (this.id() === 'objekti') {
      return this.objekti;
    }
    return this.travnik;
  });
}