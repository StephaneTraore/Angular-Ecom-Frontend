import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashbord',
  imports: [MatButtonModule,RouterLink],
  templateUrl: './admin-dashbord.component.html',
  styleUrl: './admin-dashbord.component.scss'
})
export class AdminDashbordComponent {

}
