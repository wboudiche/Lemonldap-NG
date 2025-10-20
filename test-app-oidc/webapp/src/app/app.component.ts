import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { OAuthService } from 'angular-oauth2-oidc';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { RuntimeEnvService } from './runtime-env.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  helloText = '';
  claims: Record<string, any> = {};

  constructor(public oauthService: OAuthService, private httpClient: HttpClient, private env: RuntimeEnvService) { }
  ngOnInit() {
    // Load OIDC provider metadata
    this.oauthService.loadDiscoveryDocument().then(() => {
      this.oauthService.tryLoginCodeFlow().then(() => {
        console.log('Token loaded:', this.oauthService.getAccessToken());
      });
    });
  }
  logout() {
    // Logs out the user
    this.oauthService.logOut();
    console.log("log out");
  }
  login() { 
    // Initiates OAuth2 Authorization Code flow
    // Redirects user to LemonLDAP::NG login page
    this.oauthService.initCodeFlow(); 
  }

  getHelloText() {
    // Calls the backend API using Bearer token authentication
    
    this.httpClient.get<Record<string, any>>(
      `${this.env.getEnv('BACKEND_HOST', 'http://10.1.10.32:8182')}/api/v1/hello`,
      { headers: { 'Authorization': `Bearer ${this.oauthService.getAccessToken()}` } }
    ).subscribe(claims => {
      this.helloText = `Hello user with claims : `;
      this.claims = claims;
    });
  }
}
