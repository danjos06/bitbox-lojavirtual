import { Component, inject, computed, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="flex flex-col gap-8 mb-12 h-full">
      <!-- Banner de Destaque -->
      <section class="py-10 px-6 md:px-10 shrink-0 bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] rounded-2xl flex flex-col justify-center relative shadow-2xl overflow-hidden">
        <div class="relative z-10 max-w-lg">
          <span class="bg-white/20 backdrop-blur-sm text-white px-2.5 py-1 rounded text-[10px] font-bold tracking-widest uppercase mb-3 inline-block">Destaque da Semana</span>
          <h2 class="text-2xl md:text-3xl lg:text-4xl font-heading font-black mb-2 text-white tracking-tight uppercase leading-tight">O MELHOR DO UNIVERSO GAMER</h2>
          <p class="text-white/80 text-xs md:text-sm font-medium leading-relaxed">Explore nossas ofertas em jogos de tabuleiro, RPGs e keys digitais.</p>
        </div>
        <div class="absolute right-[-5%] bottom-[-20%] w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
      </section>

      <!-- Área de Conteúdo Principal -->
      <div class="flex flex-col md:flex-row gap-6 lg:gap-8 items-start">
        
        <!-- Filtros Laterais -->
        <aside class="w-full md:w-56 shrink-0 flex flex-col gap-6">
          <section>
            <h3 class="text-xs uppercase tracking-widest text-[#606060] font-bold mb-4">Categorias</h3>
            <div class="flex flex-wrap md:flex-col gap-2">
              @for (cat of categories; track cat) {
                <button 
                  (click)="selectedCategory.set(cat)"
                  class="text-left px-3 py-2 rounded-lg text-sm transition-all whitespace-nowrap md:whitespace-normal font-medium"
                  [class.bg-[#7c3aed]]="selectedCategory() === cat"
                  [class.text-white]="selectedCategory() === cat"
                  [class.text-[#a0a0a0]]="selectedCategory() !== cat"
                  [class.hover:bg-[#1c1c1c]]="selectedCategory() !== cat"
                >
                  {{ cat }}
                </button>
              }
            </div>
          </section>
        </aside>

        <!-- Seção de Produtos -->
        <section class="flex-1 flex flex-col gap-4 w-full">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 class="text-lg font-bold">{{ catalogTitle() }}</h2>
            <div class="flex items-center gap-3">
              <span class="text-xs text-[#606060] shrink-0">Ordenar por:</span>
              <div class="relative group">
                <select 
                  [value]="sortBy()"
                  (change)="sortBy.set($any($event.target).value)"
                  class="appearance-none bg-[#141414] border border-[#2a2a2a] text-white py-1.5 pl-3 pr-8 rounded-lg outline-none focus:ring-1 focus:ring-[#7c3aed] focus:border-[#7c3aed] text-xs cursor-pointer min-w-[140px]"
                >
                  <option value="relevance">Relevância</option>
                  <option value="lowest">Menor preço</option>
                  <option value="highest">Maior preço</option>
                  <option value="bestsellers">Mais vendidos</option>
                </select>
                <span class="material-icons absolute right-2 top-1/2 -translate-y-1/2 text-[#a0a0a0] pointer-events-none text-sm group-hover:text-white transition-colors">expand_more</span>
              </div>
            </div>
          </div>

          <!-- Grade de Produtos -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            @for (product of filteredProducts(); track product.id) {
              <div class="bg-[#141414] border border-[#1e1e1e] rounded-xl overflow-hidden group hover:bg-[#1c1c1c] transition-all flex flex-col h-full hover:border-[#2a2a2a]">
                <a [routerLink]="['/produto', product.id]" class="block relative h-40 bg-[#2a2a2a] overflow-hidden shrink-0">
                  <img [src]="product.coverImage" [alt]="product.title" referrerpolicy="no-referrer" class="w-full h-full object-cover">
                  
                  @if (product.discount > 0) {
                    <div class="absolute top-2 left-2 bg-[#7c3aed] text-[10px] font-bold px-2 py-1 rounded-full z-10 text-white shadow-md">
                      -{{ product.discount }}%
                    </div>
                  }
                  <div class="absolute top-2 right-2 text-[10px] font-bold px-2 py-1 rounded-full z-10 text-white shadow-md"
                       [class.bg-blue-500]="product.type === 'digital'"
                       [class.bg-emerald-500]="product.type === 'fisico'">
                    {{ product.type === 'digital' ? 'Digital' : 'Físico' }}
                  </div>
                </a>

                <div class="p-4 flex flex-col gap-1 flex-1">
                  <p class="text-xs text-[#a0a0a0] font-medium">{{ product.category }} &bull; {{ product.platform }}</p>
                  <a [routerLink]="['/produto', product.id]" class="hover:text-[#9d5cf6] transition-colors">
                     <h4 class="font-bold text-sm text-white line-clamp-2" [title]="product.title">
                       {{ product.title }}
                     </h4>
                  </a>
                  
                  <div class="mt-auto flex items-end justify-between pt-3">
                    <div class="flex flex-col">
                      @if (product.discount > 0) {
                        <span class="text-[10px] text-[#606060] line-through leading-none mb-1 font-mono">
                          R$ {{ product.priceOriginal | number:'1.2-2':'pt-BR' }}
                        </span>
                      }
                      <span class="text-sm font-bold text-white leading-none font-mono">
                        R$ {{ product.priceSale | number:'1.2-2':'pt-BR' }}
                      </span>
                    </div>
                    
                    <button 
                      (click)="addToCart(product)"
                      class="w-8 h-8 bg-[#7c3aed] rounded-full flex items-center justify-center shadow-lg hover:shadow-[#7c3aed55] text-white transition-all transform hover:scale-105 shrink-0"
                      title="Adicionar ao Carrinho"
                    >
                      <span class="material-icons text-[14px]">shopping_cart</span>
                    </button>
                  </div>
                </div>
              </div>
            }
          </div>
        </section>
      </div>
    </div>
  `
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  products = signal<Product[]>([]);
  categories = ['Todos', 'RPG', 'Ação', 'Aventura', 'Indie', 'FPS', 'Simulação', 'Esportes', 'Tabuleiro', 'Cartas'];
  selectedCategory = signal<string>('Todos');
  sortBy = signal<string>('relevance');

  catalogTitle = computed(() => {
    const tab = this.productService.activeTab();
    if (tab === 'novidades') {
      return 'Lançamentos & Novidades';
    } else if (tab === 'promocoes') {
      return 'Ofertas & Promoções';
    }
    return 'Catálogo de Produtos';
  });

  filteredProducts = computed(() => {
    let result = this.products();

    const tab = this.productService.activeTab();
    if (tab === 'novidades') {
      result = result.filter(p => p.featured === true);
    } else if (tab === 'promocoes') {
      result = result.filter(p => p.discount > 0);
    }
    
    // Filtragem por termo de busca
    const query = this.productService.searchQuery().toLowerCase().trim();
    if (query) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) ||
        p.developer.toLowerCase().includes(query)
      );
    }
    
    // Filtragem por categoria
    const cat = this.selectedCategory();
    if (cat !== 'Todos') {
      result = result.filter(p => p.category === cat);
    }
    
    // Ordenação
    const sort = this.sortBy();
    if (sort === 'lowest') {
      result = [...result].sort((a, b) => a.priceSale - b.priceSale);
    } else if (sort === 'highest') {
      result = [...result].sort((a, b) => b.priceSale - a.priceSale);
    } else if (sort === 'bestsellers') {
      result = [...result].sort((a, b) => (a.featured === b.featured) ? 0 : a.featured ? -1 : 1);
    }
    
    return result;
  });

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.products.set(data);
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
