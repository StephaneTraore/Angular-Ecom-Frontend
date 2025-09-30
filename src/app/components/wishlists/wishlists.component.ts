import { Component, inject } from '@angular/core';
import { WishlistService } from '../../services/wishlist.service';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-wishlists',
  imports: [ProductCardComponent],
  templateUrl: './wishlists.component.html',
  styleUrl: './wishlists.component.scss'
})
export class WishlistsComponent {

  whislistService = inject(WishlistService);
  

  ngOnInit(){
    this.whislistService.init();
   
  }

  

}
