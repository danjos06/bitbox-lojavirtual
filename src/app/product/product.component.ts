import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (product(); as p) {
      <div class="mb-12 flex flex-col gap-6">
        
        <!-- Breadcrumb -->
        <nav class="flex items-center text-xs text-[#606060] uppercase tracking-widest font-bold">
          <a routerLink="/" class="hover:text-white transition-colors text-[#a0a0a0]">Jogos</a>
          <span class="mx-2">></span>
          <span class="text-white">{{ p.title }}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start mt-2">
          
          <!-- Image Gallery -->
          <div class="relative bg-[#141414] rounded-2xl border border-[#1e1e1e] overflow-hidden aspect-[4/5] shadow-lg">
            <img [src]="p.coverImage" [alt]="p.title" referrerpolicy="no-referrer" class="w-full h-full object-cover">
            
            @if (p.discount > 0) {
              <div class="absolute top-4 left-4 bg-[#7c3aed] text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg">
                -{{ p.discount }}%
              </div>
            }
            <div class="absolute top-4 right-4 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg text-white"
                 [class.bg-blue-500]="p.type === 'digital'"
                 [class.bg-emerald-500]="p.type === 'fisico'">
              {{ p.type === 'digital' ? 'Digital' : 'Físico' }}
            </div>
          </div>

          <!-- Info -->
          <div class="flex flex-col gap-6">
            <div>
              <h1 class="text-3xl lg:text-4xl font-heading font-black text-white mb-2 leading-tight">
                {{ p.title }}
              </h1>
              <div class="flex items-center gap-3 text-[#a0a0a0] text-sm">
                <span>{{ p.category }}</span>
                <span class="w-1 h-1 bg-[#606060] rounded-full"></span>
                <span>{{ p.platform }}</span>
                <span class="w-1 h-1 bg-[#606060] rounded-full"></span>
                <span>{{ p.developer }}</span>
              </div>
            </div>

            <!-- Pricing Block -->
            <div class="bg-[#141414] border border-[#1e1e1e] rounded-xl p-6">
              <div class="flex items-end justify-between mb-6">
                <div class="flex flex-col">
                  @if (p.discount > 0) {
                    <span class="text-[#606060] line-through text-sm mb-1 font-mono">
                      R$ {{ p.priceOriginal | number:'1.2-2' }}
                    </span>
                  }
                  <span class="text-4xl font-bold text-white font-mono tracking-tight">
                    R$ {{ p.priceSale | number:'1.2-2' }}
                  </span>
                </div>
              </div>

              <button 
                (click)="addToCart(p)"
                class="w-full bg-[#7c3aed] hover:bg-[#9d5cf6] text-white font-bold text-sm uppercase tracking-wider py-4 rounded-xl transition-all shadow-[0_4px_20px_rgba(124,58,237,0.3)] hover:shadow-[0_6px_25px_rgba(124,58,237,0.5)] flex justify-center items-center gap-2"
              >
                <span class="material-icons text-[18px]">shopping_cart</span>
                Adicionar ao Carrinho
              </button>
              
              <div class="mt-4 text-center text-xs text-[#606060]">
                Pagamento seguro e envio imediato (para produtos digitais)
              </div>
            </div>

            <!-- Description -->
            <div class="mt-2">
              <h3 class="text-xs uppercase tracking-widest text-[#606060] font-bold mb-3">Sobre o produto</h3>
              <p class="text-[#a0a0a0] text-sm leading-relaxed whitespace-pre-line">
                {{ p.description }}
              </p>
            </div>

          </div>
        </div>

      </div>
    } @else {
      <div class="py-20 text-center text-[#a0a0a0]">
        <p>Produto não encontrado.</p>
        <a routerLink="/" class="text-[#7c3aed] hover:underline mt-4 inline-block font-medium">Voltar para o início</a>
      </div>
    }
  `
})
export class ProductPageComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  product = signal<Product | undefined>(undefined);

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const idStr = params.get('id');
      if (idStr) {
        this.productService.getProductById(Number(idStr)).subscribe(p => {
          this.product.set(p);
        });
      }
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
