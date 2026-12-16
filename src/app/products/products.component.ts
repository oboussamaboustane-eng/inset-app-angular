import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CurrencyPipe, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products: any;
  keyword: string = '';
  newProduct = { name: '', price: 0, quantity: 1, selected: false };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits :', err);
      }
    });
  }

  filteredProducts() {
    if (!this.products) return [];
    return this.products.filter((p: any) =>
      p.name.toLowerCase().includes(this.keyword.toLowerCase())
    );
  }

  handleAddProduct() {
    if (!this.newProduct.name.trim()) return;
    this.productService.saveProduct(this.newProduct).subscribe({
      next: () => {
        this.newProduct = { name: '', price: 0, quantity: 1, selected: false };
        this.getProducts();
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout :', err);
      }
    });
  }

  handleToggleSelected(p: any) {
    this.productService.toggleSelected(p).subscribe({
      next: () => {
        this.getProducts();
      },
      error: (err) => {
        console.error('Erreur lors de la mise à jour :', err);
      }
    });
  }

  handleDelete(p: any) {
    const conf = confirm('Voulez-vous vraiment supprimer ' + p.name + ' ?');
    if (conf) {
      this.productService.deleteProduct(p).subscribe({
        next: () => {
          this.getProducts();
        },
        error: (err) => {
          console.error('Erreur de suppression :', err);
        }
      });
    }
  }
}
