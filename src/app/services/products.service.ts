import { Injectable } from '@angular/core';
import { Iproduct } from '../models/products';
import { Observable } from 'rxjs/internal/Observable';
import { of, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  forfirstactivesub$:BehaviorSubject<boolean>=new BehaviorSubject<boolean>(false)

   prodarr:Iproduct[]=[
    {
      prodid:'123',
      name:'samsung',
    status:'In-progress',
    canreturn:0
    },
     {
      prodid:'124',
      name:'Oppo',
    status:'Dilivered',
    canreturn:1
    },
    {
      prodid:'125',
      name:'Poco',
    status:'Dispatched',
    canreturn:1
    }
  ]


  constructor() { }

  ferchproducts():Observable<Iproduct[]>{
    return of(this.prodarr)
  }
fetchpropductbyid(id:string):Observable<Iproduct>{
  return of(this.prodarr.find(p=>p.prodid==id)!)
}

addproduct(prod:Iproduct):Observable<Iproduct>{
  this.prodarr.unshift(prod)
  return of(prod)
}


updateproduct(prod:Iproduct):Observable<Iproduct>{
  let ob=this.prodarr.findIndex(p=>p.prodid==prod.prodid)
  this.prodarr[ob]=prod
  return of(prod)
}

removeprod(id:string):Observable<Iproduct[]>{
  let i=this.prodarr.findIndex(p=>p.prodid===id)
 // this.prodarr=this.prodarr.filter(p=>p.prodid=id)
  let re=this.prodarr.splice(i,1)
  return of(re)
}

oneditid(id:string):Observable<Iproduct>{
 return of(this.prodarr.find(p=>p.prodid==id)!)
}



}
