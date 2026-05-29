import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../services/cart.service';
import { AuthService } from '../services/auth.service';
import { ProductService } from '../services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <header class="h-16 px-4 md:px-8 flex items-center justify-between bg-[#0d0d0d] border-b border-[#2a2a2a] sticky top-0 z-50">
      
      <div class="flex items-center gap-4 shrink-0">
        <img src="./bitbox_icon.png" alt="Logo" class="w-10 h-10 rounded-full object-cover">
        <a routerLink="/" class="text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity font-heading">
          <span class="text-white">Bit</span><span class="text-[#7c3aed]">&Box</span>
        </a>
      </div>

      <!-- Search -->
      <div class="hidden md:block relative w-80">
        <span class="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-[#606060] text-[18px]">search</span>
        <input 
          type="text" 
          placeholder="Buscar jogos, tabuleiros..." 
          [value]="searchQuery()"
          (input)="onSearchInput($event)"
          class="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-[#606060] focus:outline-none focus:ring-2 focus:ring-[#7c3aed55] transition-all"
        >
      </div>

      <!-- Actions -->
      <nav class="flex items-center gap-4 md:gap-8">
        <div class="hidden md:flex gap-6 text-sm font-medium">
          <button 
            (click)="selectTab('explorar')"
            class="transition-colors font-medium text-sm cursor-pointer"
            [class.text-white]="activeTab() === 'explorar'"
            [class.text-[#a0a0a0]]="activeTab() !== 'explorar'"
            [class.hover:text-white]="activeTab() !== 'explorar'"
          >
            Explorar
          </button>
          <button 
            (click)="selectTab('novidades')"
            class="transition-colors font-medium text-sm cursor-pointer"
            [class.text-white]="activeTab() === 'novidades'"
            [class.text-[#a0a0a0]]="activeTab() !== 'novidades'"
            [class.hover:text-white]="activeTab() !== 'novidades'"
          >
            Novidades
          </button>
          <button 
            (click)="selectTab('promocoes')"
            class="transition-colors font-medium text-sm cursor-pointer"
            [class.text-white]="activeTab() === 'promocoes'"
            [class.text-[#a0a0a0]]="activeTab() !== 'promocoes'"
            [class.hover:text-white]="activeTab() !== 'promocoes'"
          >
            Promoções
          </button>
        </div>
        
        <div class="flex items-center gap-5 pl-0 md:pl-8 border-l border-transparent md:border-[#2a2a2a]">
          <a routerLink="/carrinho" class="relative cursor-pointer text-[#a0a0a0] hover:text-white transition-colors flex items-center justify-center">
            <span class="material-icons text-[24px]">shopping_cart</span>
            @if (cartCount() > 0) {
              <span class="absolute -top-1 -right-1 bg-[#7c3aed] text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold text-white">{{ cartCount() }}</span>
            }
          </a>
          
          <div class="relative group flex items-center">
            <a [routerLink]="(user$ | async) ? null : '/login'" class="w-8 h-8 rounded-full bg-[#1c1c1c] border border-[#2a2a2a] flex items-center justify-center cursor-pointer text-[#a0a0a0] hover:text-white transition-colors">
               <span class="material-icons text-[18px]">person</span>
            </a>
            @if (user$ | async; as user) {
               <div class="absolute top-8 right-0 mt-2 w-48 bg-[#141414] border border-[#2a2a2a] rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div class="px-4 py-3 border-b border-[#2a2a2a]">
                    <p class="text-sm font-medium text-white line-clamp-1">{{ user.name }}</p>
                    <p class="text-xs text-[#a0a0a0] truncate">{{ user.email }}</p>
                  </div>
                  <div class="py-1">
                    <button (click)="logout()" class="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-[#1c1c1c] transition-colors">
                      Sair
                    </button>
                  </div>
               </div>
            }
          </div>
        </div>
      </nav>
    </header>
  `
})
export class HeaderComponent {
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  private productService = inject(ProductService);
  private router = inject(Router);

  cartCount = this.cartService.cartCount;
  user$ = this.authService.user$;
  searchQuery = this.productService.searchQuery;
  activeTab = this.productService.activeTab;

  selectTab(tab: 'explorar' | 'novidades' | 'promocoes') {
    this.productService.activeTab.set(tab);
    this.productService.searchQuery.set('');
    if (this.router.url !== '/') {
      this.router.navigate(['/']);
    }
  }

  onSearchInput(event: Event) {
    const query = (event.target as HTMLInputElement).value;
    this.productService.searchQuery.set(query);
    if (this.router.url !== '/') {
      this.router.navigate(['/']);
    }
  }

  logout() {
    this.authService.logout();
  }
}
