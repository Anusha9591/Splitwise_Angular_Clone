import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-oauth-success',
  template: `<p>Logging you in...</p>`,
})
export class OAuthSuccessComponent implements OnInit {
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const accessToken = params['accessToken'];
      const refreshToken = params['refreshToken'];

      if (!accessToken) {
        console.error('No token received');
        return;
      }

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);

      this.loading = false;
      this.router.navigate(['/']);
      // this.router.navigate(['/dashboard']); // or home
    });
  }
}
