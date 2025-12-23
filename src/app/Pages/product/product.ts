import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice } from '../../apiservice';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [CommonModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  product:any[]=[];   //for unknown size array
  constructor(private apiservice:Apiservice ,private cdr:ChangeDetectorRef){} //
  ngOnInit() {// Call the getProduct method from Apiservice
    this.apiservice.getProduct().subscribe((data:any) =>{  // Store the received data in the product variable
      this.product=data;this.cdr.detectChanges();

    });
  }

}
//