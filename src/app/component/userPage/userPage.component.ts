import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../services/UserService';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { environment } from '../../../env/environnement';
import { CookieService } from 'ngx-cookie-service';

export interface Description {
  country: string;
  image: string;
  description: string;
}

@Component({
  selector: 'user-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: 'userPage.component.html',
  styleUrls: ['./userPage.component.scss']
})

export class UserPageComponent implements OnInit {

    private apiUrl = environment.apiUrl;

    private http = inject(HttpClient);

    favorites: Description[] = [];

    constructor(public userService: UserService, public router: Router, public cookieService: CookieService) {}

    get getUsername() {
        if (this.cookieService.check('username')) {
        return this.cookieService.get('username');
        }
        return null;
    }

    ngOnInit(): void {
        this.displayFavorite();
    }

    displayFavorite() {
        if (!this.getUsername) {
        console.error('Utilisateur non connecté');
        return;
        }
        console.log('Username récupéré:', this.getUsername);

        this.http.get<string[]>(`${this.apiUrl}/userPage/${this.getUsername}`).subscribe({
        next: (data) => {
            data.forEach((country) => {
                this.http.get<Description>(`${this.apiUrl}/description/${country}`).subscribe({
                    next: (config) => {
                        this.favorites.push({
                            country: country,
                            description: config.description,
                            image: config.image
                        });
                    },
                    error: (err) => {
                        console.error('Erreur API:', err);
                        alert('Erreur : aucune description correspondante pour ce pays.');
                    }
                });
            });
        },
        error: (err) => {
            console.error('Erreur API:', err);
            alert(`Erreur inattendue (${err.status})`);
        }
        });
    }

    animateDelete(event: Event, country: string) {
        const element = event.target as HTMLElement;

        element.classList.add('deleting');

        setTimeout(() => {
            this.deleteCountry(country);
        }, 500);
    }

    deleteCountry(country: String) {
        const body = {
            username: this.getUsername, 
            country: country
        };

        this.http.delete<String>(`${this.apiUrl}/userPage/delete`, {    
            body,
            responseType: 'text' as 'json'})
            .subscribe({
            next: (config) => {
                console.log('Enregistré avec succès:', config);
                this.favorites = this.favorites.filter(fav => fav.country !== body.country);
            },
            error: (err) => {
                console.error('Erreur API:', err);
                alert(`Erreur inattendue (${err.status})`);
            }
        });
    }
}
