import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { LunchMenu } from '../lunch-menu/lunch-menu';

@Component({
  selector: 'app-navbar',
  imports: [
    LunchMenu,
    MatIconModule
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

}
