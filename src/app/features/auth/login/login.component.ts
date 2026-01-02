import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  submitted = false;
  error = '';
  returnUrl: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {
    // Redirect if already logged in
    if (this.authService.currentUserValue) {
      const role = this.authService.currentUserValue.role;
      this.router.navigate([`/${role}/dashboard`]);
    }
  }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  // Convenience getter for easy access to form fields
  get f() { return this.loginForm.controls; }

  onSubmit(): void {
    this.submitted = true;
    this.error = '';

    // Stop if form is invalid
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.authService.login(this.f['email'].value, this.f['password'].value)
      .subscribe({
        next: (response) => {
          const role = response.user.role;
          this.router.navigate([`/${role}/dashboard`]).then(() => {
            this.loading = false;
          }).catch(() => {
            this.error = `Unable to navigate to ${role} dashboard. Route may not be configured.`;
            this.loading = false;
          });
        },
        error: (error) => {
          this.error = error.message || 'Invalid credentials';
          this.loading = false;
        }
      });
  }

  fillDemoCredentials(role: string): void {
    switch(role) {
      case 'owner':
        this.loginForm.patchValue({
          email: 'owner@test.com',
          password: 'password'
        });
        break;
      case 'workshop':
        this.loginForm.patchValue({
          email: 'workshop@test.com',
          password: 'password'
        });
        break;
      case 'qa':
        this.loginForm.patchValue({
          email: 'qa@test.com',
          password: 'password'
        });
        break;
    }
  }
}