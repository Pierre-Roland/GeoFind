import { Component } from '@angular/core';
import { MapComponent } from '../map/map.component';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../services/UserService';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MapComponent, CommonModule],
  templateUrl: 'Home.component.html',
  styleUrls: ['./Home.component.scss']
})

export class HomeComponent {
  constructor(private userService: UserService, private route: ActivatedRoute, private cookieService: CookieService) {}

  ngOnInit() {
    let country = this.route.snapshot.paramMap.get('country');
    if (country != null) {
      this.userService.setCountry(country);
    }
  }
}
