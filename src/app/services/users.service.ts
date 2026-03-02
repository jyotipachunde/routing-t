import { Injectable } from '@angular/core';
import {Iuser} from '../models/users'
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
 
  arr: Iuser[] = [
    {
      username: "john",
      userId: '23',
      userRole: 'Admin',
      profileDiscription: 'lorem lorem',
      profileImg: 'https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg',
      skill: ['js', 'ts'],
      experienceYears: "3 to 5",
      isactive: true,
      address: {
        current: {
          city: 'delli',
          state: 'delli',
          country: 'india',
          zipcode: '123 123'
        },
        permanent: {
          city: 'delli',
          state: 'delli',
          country: 'india',
          zipcode: '123 123'
        }
      }

    },
    {
      username: "jane",
      userId: '24',
      userRole: 'candidate',
      profileDiscription: 'lorem lorem',
      profileImg: 'https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg',
      skill: ['js', 'ts'],
      experienceYears: "3 to 5",
      isactive: false,
      address: {
        current: {
          city: 'delli',
          state: 'delli',
          country: 'india',
          zipcode: '123 123'
        },
        permanent: {
          city: 'kolkatta',
          state: 'up',
          country: 'india',
          zipcode: '123 123'
        }
      }

    }
  ]

  usersub$:BehaviorSubject<boolean>=new BehaviorSubject<boolean>(false)

  constructor() { }
   
  getallusers():Observable<Iuser[]>{
    return of(this.arr)
  }

  getuserbyid(id:string):Observable<Iuser>{
    const user=this.arr.find((user)=>user.userId===id)
    return of(user!)
  }

  removeuser(id:string):Observable<string>{
    this.arr=this.arr.filter((user)=>user.userId!==id)
    return of(id)
  }

  adduser(user:Iuser):Observable<Iuser>{
    this.arr.push(user)
    return of(user)
  }

  updateusewr(user:Iuser):Observable<Iuser>{
    let i=this.arr.findIndex((u)=>u.userId===user.userId)
    this.arr[i]=user
      return of(user)
  }


}
