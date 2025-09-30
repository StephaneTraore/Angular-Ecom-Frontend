import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField, MatInputModule } from '@angular/material/input';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [MatInputModule,MatFormField,MatButtonModule,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  authService = inject(AuthService)
  formbuilder = inject(FormBuilder);
  router = inject(Router);

  registerForm = this.formbuilder.group({
    name: ['',[Validators.required]],
    email: ['',[Validators.required, Validators.email]],
    password: ['',[Validators.minLength(4)]],
  });

  register(){
    let value =  this.registerForm.value;
    this.authService.register(value.name!,value.email!,value.password!).subscribe(result=>{
      alert("Utilisateur créer");
      this.router.navigateByUrl("/login");
    });
  }

}
