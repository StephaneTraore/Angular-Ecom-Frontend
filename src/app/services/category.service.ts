import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { category } from '../types/category';
import { product } from '../types/product';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  http =inject(HttpClient)
  constructor() { }

  getCategories(){

    return this.http.get<category[]>('http://localhost:3000/category');
  }

  getCategoryById(id: string){
    return this.http.get<category>('http://localhost:3000/category/' + id);
  }

  addCategory(name:string){
    return this.http.post('http://localhost:3000/category', {
      name: name,
    });
  }

  updateCategory(id:string, name:string){
    return this.http.put('http://localhost:3000/category/' + id, {
      name: name,
    })
  }

  deleteCategoryById(id: string){
    return this.http.delete('http://localhost:3000/category/' + id);
  }

  

}
