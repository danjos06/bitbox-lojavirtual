import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="max-w-sm mx-auto my-12 md:my-20 flex flex-col gap-6">
      <div class="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-8 relative overflow-hidden shadow-2xl">
        
        <!-- Decoration -->
        <div class="absolute -top-10 -right-10 w-32 h-32 bg-[#7c3aed] opacity-20 blur-[50px] rounded-full pointer-events-none"></div>

        <div class="text-center mb-8 relative z-10 flex flex-col gap-2">
          <h1 class="text-2xl font-heading font-black text-white">Bem-vindo de volta!</h1>
          <p class="text-[#a0a0a0] text-sm font-medium">Acesse sua conta para ver seus pedidos e keys.</p>
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-4 relative z-10">
          
          <div class="flex flex-col gap-1.5">
             <label class="text-[11px] font-bold uppercase tracking-wider text-[#606060]">
               Email
               <input type="email" formControlName="email" placeholder="seu@email.com" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2" [class.border-red-500]="isInvalid('email')">
             </label>
             @if (isInvalid('email')) {
               <p class="text-red-500 text-[10px] font-bold uppercase tracking-wider mt-1">E-mail inválido.</p>
             }
          </div>

          <div class="flex flex-col gap-1.5">
             <label class="text-[11px] font-bold uppercase tracking-wider text-[#606060]">
               Senha
               <input type="password" formControlName="password" placeholder="••••••••" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2" [class.border-red-500]="isInvalid('password')">
             </label>
             @if (isInvalid('password')) {
               <p class="text-red-500 text-[10px] font-bold uppercase tracking-wider mt-1">Senha obrigatória.</p>
             }
          </div>

          <button 
            type="submit" 
            [disabled]="loginForm.invalid"
            class="w-full mt-2 bg-[#7c3aed] text-white font-bold text-sm uppercase tracking-wider py-3 rounded-xl hover:bg-[#9d5cf6] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_14px_rgba(124,58,237,0.3)] hover:shadow-[0_6px_20px_rgba(124,58,237,0.4)] disabled:shadow-none"
          >
            Entrar
          </button>
          
        </form>

        <div class="mt-6 text-center text-sm font-medium text-[#a0a0a0]">
          Não tem uma conta? <br/> <a routerLink="/cadastro" class="text-white hover:text-[#7c3aed] hover:underline font-bold mt-1 inline-block transition-colors">Cadastre-se grátis</a>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  isInvalid(controlName: string): boolean {
    const control = this.loginForm.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  onSubmit() {
    if (this.loginForm.valid) {
      // Mock login process
      const email = this.loginForm.get('email')?.value;
      const name = email.split('@')[0];
      
      this.authService.login({ name, email });
      this.router.navigate(['/']);
    }
  }
}
