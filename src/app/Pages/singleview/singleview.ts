import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../../apiservice';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-singleview',
  templateUrl: './singleview.html',
  styleUrl: './singleview.css',
  imports: [CommonModule],
})
export class Singleview {
//declare an array
singleproduct:any;
//create constructor and object of api service object
constructor(private route:ActivatedRoute,private apiservice:Apiservice,private cdr:ChangeDetectorRef){}
//pageload
ngOnInit()
{
  //parameter mapping
  const
  productid=this.route.snapshot.paramMap.get('titleid');
  if(productid)
  {
    this.apiservice.getsingleproduct(productid).subscribe((data)=>{this.singleproduct=data; this.cdr.detectChanges();});
  }
}
}
