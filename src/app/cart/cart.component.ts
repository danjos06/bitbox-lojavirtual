import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-4xl mx-auto mb-12 flex flex-col gap-6 mt-4">
      <h1 class="text-3xl md:text-4xl font-heading font-black text-white">Seu Carrinho</h1>

      @if (cartItems().length === 0) {
        <div class="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-12 text-center flex flex-col items-center shadow-lg">
          <span class="material-icons text-6xl text-[#2a2a2a] mb-4">shopping_cart</span>
          <h2 class="text-xl text-white font-bold mb-2 font-heading">Seu carrinho está vazio</h2>
          <p class="text-[#a0a0a0] mb-8 text-sm">Adicione jogos e tabuleiros para continuar.</p>
          <a routerLink="/" class="px-8 py-3 bg-[#7c3aed] text-white rounded-xl font-bold text-sm shadow-[0_4px_14px_rgba(124,58,237,0.3)] hover:shadow-[0_6px_20px_rgba(124,58,237,0.4)] hover:bg-[#9d5cf6] transition-all uppercase tracking-wider">
            Explorar Loja
          </a>
        </div>
      } @else {
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          <!-- Lista de Itens -->
          <div class="md:col-span-2 flex flex-col gap-4">
            @for (item of cartItems(); track item.product.id) {
              <div class="bg-[#141414] border border-[#1e1e1e] rounded-xl p-4 flex gap-4 items-center group transition-colors hover:border-[#2a2a2a]">
                
                <img [src]="item.product.coverImage" [alt]="item.product.title" referrerpolicy="no-referrer" class="w-16 h-20 object-cover rounded-lg border border-[#2a2a2a] shrink-0">
                
                <div class="flex-1 min-w-0">
                  <a [routerLink]="['/produto', item.product.id]" class="hover:text-[#9d5cf6] transition-colors">
                    <h3 class="text-white font-bold text-sm truncate">{{ item.product.title }}</h3>
                  </a>
                  <p class="text-xs text-[#606060] mt-0.5 uppercase tracking-wider font-semibold">{{ item.product.platform }}</p>
                  <p class="text-white font-mono font-bold mt-2 text-sm">R$ {{ item.product.priceSale | number:'1.2-2' }}</p>
                </div>

                <!-- Controles -->
                <div class="flex flex-col items-end gap-3 shrink-0">
                  <button 
                    (click)="removeItem(item.product.id)" 
                    class="text-[#606060] hover:text-red-500 transition-colors"
                    title="Remover item"
                  >
                    <span class="material-icons text-[18px]">close</span>
                  </button>
                  
                  <div class="flex items-center border border-[#2a2a2a] rounded-lg overflow-hidden bg-[#0a0a0a]">
                    <button (click)="updateQuantity(item.product.id, item.quantity - 1)" class="w-7 h-7 flex items-center justify-center text-[#a0a0a0] hover:text-white hover:bg-[#1c1c1c] transition-colors">
                      <span class="material-icons text-[14px]">remove</span>
                    </button>
                    <span class="w-8 text-center text-xs font-mono text-white font-bold">{{ item.quantity }}</span>
                    <button (click)="updateQuantity(item.product.id, item.quantity + 1)" class="w-7 h-7 flex items-center justify-center text-[#a0a0a0] hover:text-white hover:bg-[#1c1c1c] transition-colors">
                      <span class="material-icons text-[14px]">add</span>
                    </button>
                  </div>
                </div>

              </div>
            }
          </div>

          <!-- Lateral de Resumo -->
          <div class="md:col-span-1">
            <div class="bg-[#141414] border border-[#1e1e1e] rounded-xl p-6 sticky top-24 shadow-lg">
              <h3 class="text-sm uppercase tracking-widest text-[#606060] font-bold mb-6">Resumo</h3>
              
              <div class="space-y-4 text-sm mb-6">
                <div class="flex justify-between text-[#a0a0a0]">
                  <span>Subtotal</span>
                  <span class="font-mono text-white font-medium">R$ {{ cartSubtotal() | number:'1.2-2' }}</span>
                </div>
                <div class="flex justify-between text-[#a0a0a0]">
                  <span>Entrega Digital</span>
                  <span class="text-emerald-500 font-bold">Grátis</span>
                </div>
                <div class="border-t border-[#2a2a2a] pt-4 mt-4 flex justify-between items-end">
                  <span class="text-white font-bold">Total</span>
                  <span class="text-xl font-black text-white font-mono leading-none">
                    R$ {{ cartSubtotal() | number:'1.2-2' }}
                  </span>
                </div>
              </div>

              <button 
                (click)="goToCheckout()"
                class="w-full bg-[#7c3aed] text-white font-bold text-sm uppercase tracking-wider py-3 px-4 rounded-xl hover:bg-[#9d5cf6] transition-all shadow-[0_4px_14px_rgba(124,58,237,0.3)] hover:shadow-[0_6px_20px_rgba(124,58,237,0.4)] flex items-center justify-center gap-2"
              >
                Finalizar Compra
                <span class="material-icons text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>

        </div>
      }
    </div>
  `
})
export class CartComponent {
  private cartService = inject(CartService);
  private router = inject(Router);

  cartItems = this.cartService.cartItems;
  cartSubtotal = this.cartService.cartSubtotal;

  updateQuantity(productId: number, newQuantity: number) {
    this.cartService.updateQuantity(productId, newQuantity);
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  goToCheckout() {
    this.router.navigate(['/checkout']);
  }
}
