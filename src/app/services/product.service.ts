import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product';
import { MOCK_PRODUCTS } from '../data/products.mock';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  searchQuery = signal<string>('');
  activeTab = signal<'explorar' | 'novidades' | 'promocoes'>('explorar');

  getProducts(): Observable<Product[]> {
    return of(MOCK_PRODUCTS);
  }

  getProductById(id: number): Observable<Product | undefined> {
    return of(MOCK_PRODUCTS.find(p => p.id === id));
  }
}
