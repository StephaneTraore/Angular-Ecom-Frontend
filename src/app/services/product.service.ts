import { Injectable, inject } from '@angular/core';
import { product } from '../types/product';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  
  http =inject(HttpClient)
  constructor() { }

  getAllProducts(){

    return this.http.get<product[]>( environment.apiUrl +'/product');
  }

  getProductById(id: string){
    return this.http.get<product>( environment.apiUrl  +'/product/' + id);
  }

  addProduct(model :product){
    return this.http.post( environment.apiUrl + '/product', model) 
  }

  updateProduct(id:string, model: product){
    return this.http.put( environment.apiUrl + '/product/' + id, model);
  }

  deleteProductById(id: string){
    return this.http.delete( environment.apiUrl + '/product/' + id);
  }
}
