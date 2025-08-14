import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/products.model';
import { CartService } from '../../../services/cart.service';
import { PrimaryButtonComponent } from '../../../components/primary-button/primary-button.component';

@Component({
  selector: 'app-cart-item',
  imports: [PrimaryButtonComponent],
  template: `
    <!-- <div
      class="bg-white shadow-md border rounded-xl p-6 flex gap-4 justify-between items-center"
    > -->
    <div
      class="bg-white shadow-md border rounded-xl p-6 grid grid-cols-[50px_auto_100px] items-center gap-4 "
    >
      <img
        [src]="item().image"
        class="w-[50px] h-[50px] object-contain aspect-square"
      />
      <div class="flex flex-col">
        <span class="text-md font-bold">{{ item().title }}</span>
        <span class="text-sm">{{ '$' + item().price }}</span>
      </div>
      <div>
        <app-primary-button
          label="Remove"
          (btnClicked)="cartService.removeFromCart(item())"
          class="w-[100px]"
        />
      </div>
    </div>
  `,
  styles: ``,
})
export class CartItemComponent {
  item = input.required<Product>();
  cartService = inject(CartService);
}
