import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/AuthService ';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'header-geo',
  imports: [AsyncPipe, RouterModule],
  templateUrl: 'header.component.html',
  styleUrls: ['./header.component.scss']
})

export class HeaderComponent {
  constructor(private auth: AuthService, public router: Router, public cookieService: CookieService) {}

  logout() {
    this.cookieService.delete('username');
    this.auth.logout();
    this.router.navigate(['/home']);
  }
}
