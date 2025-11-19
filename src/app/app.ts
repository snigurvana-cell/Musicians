import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 title = signal('Мої улюблені музиканти');


 artists = [
    {
      name: 'Imagine Dragons',
      genre: 'Pop Rock / Alternative',
      description: 'Американський гурт із Лас-Вегаса, відомий піснями "Believer" і "Radioactive".',
      image: 'assets/imagine-dragons.jpg'
    },
    {
      name: 'The Weeknd',
      genre: 'R&B / Pop',
      description: 'Канадський співак і продюсер, автор хітів "Blinding Lights" та "Save Your Tears".',
      image: 'assets/the-weeknd.jpg'
    },
    {
      name: 'Coldplay',
      genre: 'Pop Rock',
      description: 'Британський гурт, відомий своїми мелодійними композиціями та яскравими шоу.',
      image: 'assets/cold-play.jpg'
    }
  ];
}