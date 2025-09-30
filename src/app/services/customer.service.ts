import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { product } from '../types/product';
import { environment } from '../../environments/environment';
import { category } from '../types/category';
import { Brand } from '../types/brand';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  http = inject(HttpClient);

  constructor() { }

  getNewProducts(){
    return this.http.get<product[]>(environment.apiUrl + '/customer/new-products');
  }

  getFeaturedProducts(){
    return this.http.get<product[]>(environment.apiUrl + '/customer/featured-products');
  }

  getCategories(){
    return this.http.get<category[]>(environment.apiUrl + '/customer/categories');
  }

  getBrands(){
    return this.http.get<Brand[]>(environment.apiUrl + '/customer/brands');

  }

  getProducts(
    searchTerm:string, 
    categoryId:string,
    sortBy:string,
    sortOrder:number,
    brandId:string,
    page:number,
    pageSize:number){
    return this.http.get<product[]>(environment.apiUrl + `/customer/products?searchTerm=${searchTerm}&categoryId=${categoryId}&sortBy=${sortBy}&sortOrder=${sortOrder}&brandId=${brandId}&page=${page}&pageSize=${pageSize}`);
  }

  getProductById(id:string){

    return this.http.get<product>(environment.apiUrl+"/customer/product/"+id)
  }

 






}
