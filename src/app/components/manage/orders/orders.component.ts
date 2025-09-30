import { Component, inject } from '@angular/core';
import { OrderService } from '../../../services/order.service';
import { Order } from '../../../types/order';
import { DatePipe } from '@angular/common';
import { product } from '../../../types/product';
import { MatButtonModule } from '@angular/material/button';
import {MatButtonToggleModule} from '@angular/material/button-toggle';

@Component({
  selector: 'app-orders',
  imports: [DatePipe, MatButtonModule,MatButtonToggleModule ],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent {

  orderService = inject(OrderService);
  orders:Order[]=[];

  ngOnInit(){
    this.orderService.getAdminOrder().subscribe((result)=>{
      this.orders = result;
    })
  }

  sellingPrice(product:product){
    return Math.round( product.price - (product.price*product.discount)/100)
  }

  statusChanged(button:any, order:Order){
    this.orderService.updateOrderStatus(order._id!, button.value).subscribe((result)=>{
      alert("status modifié")
    });
  }

}
