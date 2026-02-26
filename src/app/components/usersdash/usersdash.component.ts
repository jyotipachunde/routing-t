import { Component, OnInit } from '@angular/core';
import { Iuser } from 'src/app/models/users';
import { UsersService } from 'src/app/services/users.service';

@Component({
  selector: 'app-usersdash',
  templateUrl: './usersdash.component.html',
  styleUrls: ['./usersdash.component.scss']
})
export class UsersdashComponent implements OnInit {
arr!:Iuser[]
  constructor(
    private userservice: UsersService
  ) { }

  ngOnInit(): void {
    this. gettingdata()
  }

  gettingdata(){
  this.userservice.getallusers().subscribe(
  {
    next:res=>{
      console.log(res)
      this.arr=res
    },
     error:err=>{
      console.log(err)
    }
  }

  )
  }

}
