import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, ValidatorFn, AbstractControl } from '@angular/forms';
import { AuthService } from '../services/auth.service';

function passwordMatchValidator(): ValidatorFn {
  return (control: AbstractControl): Record<string, boolean> | null => {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { 'passwordMismatch': true };
    }
    return null;
  };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="max-w-md mx-auto my-12 md:my-20 flex flex-col gap-6">
      <div class="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-8 relative overflow-hidden shadow-2xl">
        
        <!-- Decoration -->
        <div class="absolute -top-10 -left-10 w-32 h-32 bg-[#7c3aed] opacity-20 blur-[50px] rounded-full pointer-events-none"></div>

        <div class="text-center mb-8 relative z-10 flex flex-col gap-2">
          <h1 class="text-2xl font-heading font-black text-white">Criar Conta</h1>
          <p class="text-[#a0a0a0] text-sm font-medium">Junte-se à Bit&Box hoje mesmo.</p>
        </div>

        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-4 relative z-10">
          
          <div class="flex flex-col gap-1.5">
             <label class="text-[11px] font-bold uppercase tracking-wider text-[#606060]">
               Nome Completo
               <input type="text" formControlName="name" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2" [class.border-red-500]="isInvalid('name')">
             </label>
             @if (isInvalid('name')) {
               <p class="text-red-500 text-[10px] font-bold uppercase tracking-wider mt-1">Nome é obrigatório.</p>
             }
          </div>

          <div class="flex flex-col gap-1.5">
             <label class="text-[11px] font-bold uppercase tracking-wider text-[#606060]">
               Email
               <input type="email" formControlName="email" placeholder="seu@email.com" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2" [class.border-red-500]="isInvalid('email')">
             </label>
             @if (isInvalid('email')) {
               <p class="text-red-500 text-[10px] font-bold uppercase tracking-wider mt-1">E-mail inválido.</p>
             }
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="flex flex-col gap-1.5">
               <label class="text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                 CPF
                 <input type="text" formControlName="cpf" placeholder="000.000.000-00" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors font-mono mt-2" [class.border-red-500]="isInvalid('cpf')">
               </label>
               @if (isInvalid('cpf')) {
                 <p class="text-red-500 text-[10px] font-bold uppercase tracking-wider mt-1">CPF inválido.</p>
               }
            </div>
            <div class="flex flex-col gap-1.5">
               <label class="text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                 Data Nasc.
                 <input type="date" formControlName="birthDate" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-[#a0a0a0] text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2" [class.border-red-500]="isInvalid('birthDate')">
               </label>
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
             <label class="text-[11px] font-bold uppercase tracking-wider text-[#606060]">
               Senha
               <input type="password" formControlName="password" placeholder="••••••••" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2" [class.border-red-500]="isInvalid('password')">
             </label>
             @if (isInvalid('password')) {
               <p class="text-red-500 text-[10px] font-bold uppercase tracking-wider mt-1">A senha deve ter no mínimo 6 caracteres.</p>
             }
          </div>

          <div class="flex flex-col gap-1.5">
             <label class="text-[11px] font-bold uppercase tracking-wider text-[#606060]">
               Confirmar Senha
               <input type="password" formControlName="confirmPassword" placeholder="••••••••" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2" [class.border-red-500]="registerForm.hasError('passwordMismatch') && (registerForm.get('confirmPassword')?.dirty || registerForm.get('confirmPassword')?.touched)">
             </label>
             @if (registerForm.hasError('passwordMismatch') && (registerForm.get('confirmPassword')?.dirty || registerForm.get('confirmPassword')?.touched)) {
               <p class="text-red-500 text-[10px] font-bold uppercase tracking-wider mt-1">As senhas não coincidem.</p>
             }
          </div>

          <button 
            type="submit" 
            [disabled]="registerForm.invalid"
            class="w-full mt-4 bg-[#7c3aed] text-white font-bold text-sm uppercase tracking-wider py-3 rounded-xl hover:bg-[#9d5cf6] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_14px_rgba(124,58,237,0.3)] hover:shadow-[0_6px_20px_rgba(124,58,237,0.4)] disabled:shadow-none"
          >
            Cadastrar
          </button>
          
        </form>

        <div class="mt-6 text-center text-sm font-medium text-[#a0a0a0]">
          Já tem uma conta? <br/> <a routerLink="/login" class="text-white hover:text-[#7c3aed] hover:underline font-bold mt-1 inline-block transition-colors">Entrar agora</a>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  registerForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    cpf: ['', [Validators.required, Validators.pattern(/^[0-9.-]+$/)]],
    birthDate: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  }, { validators: passwordMatchValidator() });

  isInvalid(controlName: string): boolean {
    const control = this.registerForm.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.router.navigate(['/login']);
    }
  }
}
