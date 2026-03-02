import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Iuser } from 'src/app/models/users';
import { UsersService } from 'src/app/services/users.service';

@Component({
  selector: 'app-usersdash',
  templateUrl: './usersdash.component.html',
  styleUrls: ['./usersdash.component.scss']
})
export class UsersdashComponent implements OnInit {
  arr!: Iuser[]
  constructor(
    private userservice: UsersService,
    private routes: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {

     this.gettingdata()

    this.userservice.usersub$.subscribe({
  next:res=>{
    setTimeout(()=>{
     if(res){
      
    this.router.navigate([this.arr[0].userId], {
      relativeTo: this.routes,
      queryParams: {
        ur: this.arr[0].userRole
      }
    }
    )
    //  this.selecteduser()
     // this.selectedproductid=this.users[0].userId
     }
    })
  }
})






    this.router.navigate([this.arr[0].userId], {
      relativeTo: this.routes,
      queryParams: {
        ur: this.arr[0].userRole
      }
    }
    )

  }

  gettingdata() {
    this.userservice.getallusers().subscribe(
      {
        next: res => {
          console.log(res)
          this.arr = res
        },
        error: err => {
          console.log(err)
        }
      }

    )
  }

}
