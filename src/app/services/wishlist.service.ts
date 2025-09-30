import { Injectable, inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { product } from '../types/product';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  http = inject(HttpClient);
  wishlists:product[]=[];

  constructor() { } 

  init(){
   return this.getWishlists().subscribe(result =>{
      this.wishlists = result;
    });
  }
  
  getWishlists(){
    return this.http.get<product[]>(environment.apiUrl+'/customer/wishlists');
  }
  addInWishlists(productId:string){
    return this.http.post(environment.apiUrl+'/customer/wishlists/'+ productId,{});
  }
  removeFromWishlists(productId:string){
    return this.http.delete(environment.apiUrl+'/customer/wishlists/'+ productId)
  }
}
