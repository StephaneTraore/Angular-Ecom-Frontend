import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [MatInputModule,MatFormField,MatButtonModule,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  authService = inject(AuthService)
  formbuilder = inject(FormBuilder);
  router = inject(Router);

  loginForm = this.formbuilder.group({ 
    email: ['',[Validators.required, Validators.email]],
    password: ['',[Validators.required]],
  });


  login(){
    this.authService.login(this.loginForm.value.email!, this.loginForm.value.password!,).subscribe((result:any)=>{
      localStorage.setItem('token', result.token);
      localStorage.setItem('user', JSON.stringify(result.user));
      this.router.navigateByUrl("/");
      
    })

  }

}
