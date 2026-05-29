import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="h-10 px-4 md:px-8 flex items-center justify-between bg-[#0a0a0a] border-t border-[#2a2a2a] text-[10px] text-[#606060] uppercase tracking-widest shrink-0 mt-auto">
      <div>Bit<span class="text-[#7c3aed]">&Box</span> Store</div>
      <div>2026 - Projeto Acadêmico • São Paulo, BR</div>
    </footer>
  `
})
export class FooterComponent {}
