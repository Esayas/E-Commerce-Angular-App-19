import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/products.model';
import { PrimaryButtonComponent } from '../../../components/primary-button/primary-button.component';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-product-card',
  imports: [PrimaryButtonComponent],
  template: `
    <div
      class="bg-white shadow-md  rounded-xl p-6 flex flex-col items-center gap-4 relative"
    >
      <div class="mx-auto">
        <img
          [src]="product().image"
          class="w-[100px] h-[100px] object-contain aspect-square"
        />
      </div>
      <div class="flex flex-col text-center mt-2">
        <span class="text-md font-bold">{{ product().title }}</span>
        <span class="text-sm ">{{ '$' + product().price }}</span>
        <app-primary-button
          label="Add to Cart"
          class="mt-2 w-[150px] mx-auto"
          (btnClicked)="cartService.addToCart(product())"
        />
      </div>
      <span
        class="absolute top-2 right-3 text-sm font-bold"
        [class]="product().stock ? 'text-green-500' : 'text-red-500'"
      >
        @if(product().stock){
        {{ product().stock }} left } @else { Out of stock }
      </span>
    </div>
  `,
  styles: ``,
})
export class ProductCardComponent {
  cartService = inject(CartService);

  product = input.required<Product>();
}
