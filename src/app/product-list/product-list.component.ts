import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {

  title:string = "My Shop" ;

  age:number = 14;

  isVerify: boolean = false;

  constructor() {

  }

  ngOnInit(): void {
  }

  getNumber(): number {
    return 3
  }

}
