import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { product } from '../../types/product';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import {MatRadioModule} from '@angular/material/radio';
import { OrderService } from '../../services/order.service';
import { Order } from '../../types/order';
import { Router } from '@angular/router';

@Component({
  selector: 'app-shopping-cart',
  imports: [MatFormField, MatLabel,ReactiveFormsModule,MatButtonModule, MatInputModule, MatRadioModule, FormsModule],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.component.scss'
})
export class ShoppingCartComponent {

  cartService = inject(CartService)
  orderService = inject(OrderService)
  router = inject(Router)

  ngOnInit(){
    this.cartService.init();
  }

  get cartItems(){
    return this.cartService.items
  }

  sellingPrice(product:product){
    return Math.round( product.price - (product.price*product.discount)/100)
  }

  addToCart(productId:string,quantity:number){
    this.cartService.addToCart(productId,quantity).subscribe(result => {
      this.cartService.init()
    })
  }

  get totalAmmount(){

    let ammount = 0;
    for (let index = 0; index < this.cartItems.length; index++) {
      const element = this.cartItems[index];
      ammount += this.sellingPrice(element.product)*element.quantity
    }
    return ammount;
  }

  orderStep:number = 0;
  paymentType = 'cash'
  formbuilder=inject(FormBuilder)
  addressForm = this.formbuilder.group({
    address1:[''],
    address2:[''],
    city:[''],
    pincode:['']
  });

  checkout(){
    this.orderStep = 1;
  }


  addAddress(){
    this.orderStep = 2;
  }

  completeOrder(){

    let order :Order= {
      items:this.cartItems,
      paymentType:this.paymentType,
      address:this.addressForm.value,
      date:new Date(),
      
    };
      console.log(order)
    this.orderService.addOrder(order).subscribe((result) => {
      alert("votre commande est terminée");
      this.cartService.init();
      this.orderStep = 0;
      this.router.navigateByUrl("/orders")
    })
    

  }



}
