import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-5xl mx-auto mb-12 flex flex-col gap-8 mt-4">
      <h1 class="text-3xl md:text-4xl font-heading font-black text-white">Checkout</h1>

      @if (orderSuccess) {
        <div class="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-8 md:p-12 text-center max-w-2xl mx-auto flex flex-col items-center shadow-lg w-full">
          <div class="w-16 h-16 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-full flex items-center justify-center mb-6">
            <span class="material-icons text-[32px]">check</span>
          </div>
          <h2 class="text-2xl md:text-3xl font-heading font-black text-white mb-3">Pedido Confirmado!</h2>
          <p class="text-[#a0a0a0] mb-6 text-sm">Obrigado por comprar na Bit&Box. Os produtos físicos começarão a ser preparados para envio, e suas chaves de acesso digitais estão disponíveis abaixo.</p>

          @if (digitalKeys.length > 0) {
            <div class="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-6 text-left mb-8">
              <h3 class="text-xs uppercase tracking-widest text-[#a0a0a0] font-bold mb-4 flex items-center gap-2">
                <span class="material-icons text-[#7c3aed] text-[16px]">vpn_key</span>
                Suas Keys Digitais Geradas
              </h3>
              <p class="text-[11px] text-[#606060] mb-4">Essas chaves simulam os códigos de ativação dos seus jogos comprados para resgate em suas respectivas plataformas.</p>
              
              <div class="space-y-3 font-sans">
                @for (item of digitalKeys; track $index) {
                  <div class="p-4 bg-[#141414] border border-[#1e1e1e] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="min-w-0 flex-1">
                      <p class="text-[10px] text-[#7c3aed] uppercase font-bold tracking-wider leading-none mb-1">Jogo Digital</p>
                      <h4 class="text-xs font-bold text-white truncate" [title]="item.productTitle">{{ item.productTitle }}</h4>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <code class="px-2.5 py-1.5 bg-[#1a0f2e] border border-[#7c3aed55] rounded text-xs font-mono font-bold text-[#b58dfa] tracking-wider select-all">
                        {{ item.key }}
                      </code>
                      <button 
                        (click)="copyToClipboard(item.key, $event)"
                        class="p-1.5 bg-[#1b1b1b] hover:bg-[#2a2a2a] border border-[#2a2a2a] rounded text-[#a0a0a0] hover:text-white transition-all flex items-center justify-center"
                        title="Copiar Key"
                      >
                        <span class="material-icons text-sm">content_copy</span>
                      </button>
                    </div>
                  </div>
                }
              </div>
            </div>
          }

          <button (click)="goHome()" class="px-8 py-3 bg-[#7c3aed] text-white rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#9d5cf6] transition-all shadow-[0_4px_14px_rgba(124,58,237,0.3)] hover:shadow-[0_6px_20px_rgba(124,58,237,0.4)]">
            Voltar para a Loja
          </button>
        </div>
      } @else {
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          <div class="lg:col-span-2 flex flex-col gap-6">
            
            <!-- Address Form (if physical items) -->
            @if (hasPhysicalItems) {
              <div class="bg-[#141414] border border-[#1e1e1e] rounded-xl p-6 md:p-8 shadow-lg">
                <h3 class="text-xs uppercase tracking-widest text-[#606060] font-bold mb-6 flex items-center gap-2">
                  <span class="material-icons text-[#7c3aed] text-[16px]">local_shipping</span>
                  Endereço de Entrega
                </h3>
                
                <form [formGroup]="addressForm" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="md:col-span-2">
                     <label class="block text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                       Nome Completo
                       <input type="text" formControlName="name" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2">
                     </label>
                  </div>
                  <div class="md:col-span-2">
                     <label class="block text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                       CPF
                       <input type="text" formControlName="cpf" placeholder="000.000.000-00" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors font-mono mt-2">
                     </label>
                  </div>
                  <div>
                     <label class="block text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                       CEP
                       <input type="text" formControlName="cep" placeholder="00000-000" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors font-mono mt-2">
                     </label>
                  </div>
                  <div class="md:col-span-2">
                     <label class="block text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                       Endereço Completo
                       <input type="text" formControlName="street" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2">
                     </label>
                  </div>
                  <div>
                     <label class="block text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                       Cidade
                       <input type="text" formControlName="city" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2">
                     </label>
                  </div>
                  <div>
                     <label class="block text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                       Estado
                       <input type="text" formControlName="state" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors mt-2">
                     </label>
                  </div>
                </form>
              </div>
            }

            <!-- Payment -->
            <div class="bg-[#141414] border border-[#1e1e1e] rounded-xl p-6 md:p-8 shadow-lg">
              <h3 class="text-xs uppercase tracking-widest text-[#606060] font-bold mb-6 flex items-center gap-2">
                <span class="material-icons text-[#7c3aed] text-[16px]">payment</span>
                Pagamento
              </h3>
              
              <div class="flex gap-4 mb-6">
                 <button (click)="paymentMethod = 'pix'" [class.border-[#7c3aed]!]="paymentMethod === 'pix'" [class.bg-white_5]="paymentMethod === 'pix'" class="flex-1 border border-[#2a2a2a] bg-[#0a0a0a] rounded-lg py-3 flex items-center justify-center gap-2 hover:border-[#606060] transition-colors text-white font-medium text-sm">
                   <span class="material-icons text-[#00bdae] text-[20px]">qr_code</span> PIX
                 </button>
                 <button (click)="paymentMethod = 'card'" [class.border-[#7c3aed]!]="paymentMethod === 'card'" [class.bg-white_5]="paymentMethod === 'card'" class="flex-1 border border-[#2a2a2a] bg-[#0a0a0a] rounded-lg py-3 flex items-center justify-center gap-2 hover:border-[#606060] transition-colors text-white font-medium text-sm">
                   <span class="material-icons text-blue-500 text-[20px]">credit_card</span> Cartão
                 </button>
              </div>

              @if (paymentMethod === 'card') {
                <form [formGroup]="paymentForm" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="md:col-span-2">
                     <label class="block text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                       Número do Cartão
                       <input type="text" formControlName="cardNumber" placeholder="0000 0000 0000 0000" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors font-mono mt-2">
                     </label>
                  </div>
                  <div class="md:col-span-2">
                     <label class="block text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                       Nome no Cartão
                       <input type="text" formControlName="cardName" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors uppercase mt-2">
                     </label>
                  </div>
                  <div>
                     <label class="block text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                       Validade (MM/YY)
                       <input type="text" formControlName="expiry" placeholder="MM/YY" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors font-mono mt-2">
                     </label>
                  </div>
                  <div>
                     <label class="block text-[11px] font-bold uppercase tracking-wider text-[#606060]">
                       CVV
                       <input type="text" formControlName="cvv" placeholder="123" class="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] transition-colors font-mono mt-2">
                     </label>
                  </div>
                </form>
              } @else {
                <div class="flex flex-col items-center justify-center py-6 px-4 border border-dashed border-[#2a2a2a] rounded-xl bg-[#0a0a0a]">
                  <div class="w-40 h-40 bg-white p-2 text-black flex items-center justify-center rounded-lg mb-4 shadow-md">
                     <!-- QR code para pagamento -->
                     <span class="material-icons" style="font-size: 140px;">qr_code_2</span>
                  </div>
                  <p class="text-[#a0a0a0] text-xs font-medium text-center max-w-xs">Escaneie o QR Code com o aplicativo do seu banco para pagar.</p>
                </div>
              }
            </div>
            
          </div>

          <!-- Resumo de Pedido -->
          <div class="lg:col-span-1 border border-[#1e1e1e] rounded-xl overflow-hidden bg-[#141414] sticky top-24 shadow-lg">
            <div class="p-6 bg-[#0a0a0a] border-b border-[#2a2a2a]">
               <h3 class="text-xs uppercase tracking-widest text-[#606060] font-bold">Resumo do Pedido</h3>
            </div>
            
            <div class="p-6">
              <div class="flex flex-col gap-4 mb-6 relative">
                 <div class="overflow-y-auto pr-2 max-h-[250px]">
                    @for (item of cartItems(); track item.product.id) {
                      <div class="flex gap-3 mb-4 last:mb-0">
                         <img [src]="item.product.coverImage" [alt]="item.product.title" referrerpolicy="no-referrer" class="w-12 h-16 object-cover rounded border border-[#2a2a2a] shrink-0">
                         <div class="flex-1 min-w-0">
                           <p class="text-white text-sm font-medium truncate">{{ item.product.title }}</p>
                           <p class="text-[#606060] text-xs font-bold uppercase tracking-wider mt-0.5">Qtd: {{ item.quantity }}</p>
                           <p class="text-white text-xs font-mono font-bold mt-1">R$ {{ (item.product.priceSale * item.quantity) | number:'1.2-2' }}</p>
                         </div>
                      </div>
                    }
                 </div>
              </div>

              <div class="border-t border-[#2a2a2a] pt-4 space-y-3 text-sm">
                 <div class="flex justify-between text-[#a0a0a0]">
                   <span>Subtotal</span>
                   <span class="font-mono text-white">R$ {{ cartSubtotal() | number:'1.2-2' }}</span>
                 </div>
                 <div class="flex justify-between text-[#a0a0a0]">
                   <span>Frete</span>
                   <span class="text-white font-mono font-bold">
                     {{ hasPhysicalItems ? 'R$ 15,90' : 'Grátis' }}
                   </span>
                 </div>
                 <div class="border-t border-[#2a2a2a] pt-3 mt-3 flex justify-between items-end">
                   <span class="text-white font-bold">Total</span>
                   <span class="text-xl font-black text-white font-mono">
                     R$ {{ (cartSubtotal() + (hasPhysicalItems ? 15.90 : 0)) | number:'1.2-2' }}
                   </span>
                 </div>
              </div>

              <button 
                [disabled]="!canSubmit()"
                (click)="confirmOrder()"
                class="w-full mt-6 bg-[#7c3aed] text-white font-bold text-sm uppercase tracking-wider py-3.5 rounded-xl hover:bg-[#9d5cf6] transition-all disabled:bg-[#1a1a1a] disabled:text-[#606060] disabled:cursor-not-allowed shadow-[0_4px_14px_rgba(124,58,237,0.3)] hover:shadow-[0_6px_20px_rgba(124,58,237,0.4)] disabled:shadow-none"
              >
                Confirmar Pedido
              </button>
            </div>
            
          </div>
        </div>
      }
    </div>
  `
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  private cartService = inject(CartService);
  private router = inject(Router);

  cartItems = this.cartService.cartItems;
  cartSubtotal = this.cartService.cartSubtotal;

  paymentMethod: 'card' | 'pix' = 'pix';
  orderSuccess = false;
  digitalKeys: { productTitle: string; key: string }[] = [];

  generateKey(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const segment = () => Array.from({length: 5}, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    return `${segment()}-${segment()}-${segment()}-${segment()}`;
  }

  copyToClipboard(text: string, event: Event) {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      
      const btn = event.currentTarget as HTMLButtonElement;
      const originalHtml = btn.innerHTML;
      btn.innerHTML = '<span class="material-icons text-sm text-emerald-500">check</span>';
      setTimeout(() => {
        btn.innerHTML = originalHtml;
      }, 1500);
    }
  }

  get hasPhysicalItems(): boolean {
    return this.cartItems().some(i => i.product.type === 'fisico');
  }

  addressForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    cpf: ['', Validators.required],
    cep: ['', Validators.required],
    street: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required]
  });

  paymentForm: FormGroup = this.fb.group({
    cardNumber: ['', Validators.required],
    cardName: ['', Validators.required],
    expiry: ['', Validators.required],
    cvv: ['', Validators.required]
  });

  canSubmit(): boolean {
    if (this.cartItems().length === 0) return false;
    
    if (this.hasPhysicalItems && this.addressForm.invalid) {
       return false;
    }

    if (this.paymentMethod === 'card' && this.paymentForm.invalid) {
       return false;
    }

    return true;
  }

  confirmOrder() {
    if (!this.canSubmit()) return;
    
    // Gerar as keys para itens digitais antes de esvaziar o carrinho
    const keys: { productTitle: string; key: string }[] = [];
    for (const item of this.cartItems()) {
      if (item.product.type === 'digital') {
        for (let i = 0; i < item.quantity; i++) {
          keys.push({
            productTitle: item.product.title,
            key: this.generateKey()
          });
        }
      }
    }
    this.digitalKeys = keys;
    
    setTimeout(() => {
      this.orderSuccess = true;
      this.cartService.clearCart();
    }, 800);
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
