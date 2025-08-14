import { Component, inject, OnInit, signal } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/products.model';
import { PrimaryButtonComponent } from '../../components/primary-button/primary-button.component';
import { CartItemComponent } from './cart-item/cart-item.component';
import { OrderSummaryComponent } from './order-summary/order-summary.component';

@Component({
  selector: 'app-cart',
  imports: [CartItemComponent, OrderSummaryComponent],
  template: `
    <div class="flex flex-col gap-4">
      <h2 class="text-2xl">Shopping Cart</h2>

      @for (item of cartService.cart(); track item.id) {
      <app-cart-item [item]="item" />
      }
      <app-order-summary />
    </div>
  `,
  styles: ``,
})
export class CartComponent implements OnInit {
  cartService = inject(CartService);
  items = signal<Product[]>(this.cartService.cart());

  ngOnInit(): void {
    // this.items = this.cartService.cart();
  }
}
