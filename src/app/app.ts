import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { Categories } from "./components/categories/categories";
import { Carousel } from "./components/carousel/carousel";
import { Body } from "./components/body/body";
import { Footer } from "./components/footer/footer";
import { DataBinding } from "./components/data-binding/data-binding";

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Carousel,
    Categories,
    Body,
    Footer,
    DataBinding
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular_project');
}


//node modules - all the 3rd party libraries gets stored. that req for the application. 

//package.json -> 