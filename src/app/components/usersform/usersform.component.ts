import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, FormArray } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from 'src/app/services/users.service';

@Component({
  selector: 'app-usersform',
  templateUrl: './usersform.component.html',
  styleUrls: ['./usersform.component.scss']
})
export class UsersformComponent implements OnInit {
  userform!: FormGroup
  isinsditmode: boolean = false

  countries: Array<{name: string}> = [
    { name: "afghanistan" },
    { name: "albania" },
    { name: "algeria" },
    { name: "andorra" },
    { name: "angola" },
    { name: "antigua and barbuda" },
    { name: "argentina" },
    { name: "armenia" },
    { name: "australia" },
    { name: "austria" },
    { name: "azerbaijan" },
    { name: "bahamas" },
    { name: "bahrain" },
    { name: "bangladesh" },
    { name: "barbados" },
    { name: "belarus" },
    { name: "belgium" },
    { name: "belize" },
    { name: "benin" },
    { name: "bhutan" },
    { name: "bolivia" },
    { name: "bosnia and herzegovina" },
    { name: "botswana" },
    { name: "brazil" },
    { name: "brunei" },
    { name: "bulgaria" },
    { name: "burkina Faso" },
    { name: "burundi" },
    { name: "cabo verde" },
    { name: "cambodia" },
    { name: "cameroon" },
    { name: "canada" },
    { name: "central African Republic" },
    { name: "chad" },
    { name: "chile" },
    { name: "China" },
    { name: "colombia" },
    { name: "comoros" },
    { name: "congo (Congo-Brazzaville)" },
    { name: "costa Rica" },
    { name: "croatia" },
    { name: "cuba" },
    { name: "cyprus" },
    { name: "czech Republic" },
    { name: "democratic Republic of the Congo" },
    { name: "denmark" },
    { name: "djibouti" },
    { name: "dominica" },
    { name: "dominican Republic" },
    { name: "ecuador" },
    { name: "egypt" },
    { name: "el Salvador" },
    { name: "equatorial Guinea" },
    { name: "eritrea" },
    { name: "estonia" },
    { name: "eswatini" },
    { name: "ethiopia" },
    { name: "fiji" },
    { name: "finland" },
    { name: "france" },
    { name: "gabon" },
    { name: "gambia" },
    { name: "georgia" },
    { name: "germany" },
    { name: "ghana" },
    { name: "greece" },
    { name: "grenada" },
    { name: "guatemala" },
    { name: "guinea" },
    { name: "guinea-Bissau" },
    { name: "guyana" },
    { name: "haiti" },
    { name: "honduras" },
    { name: "hungary" },
    { name: "iceland" },
    { name: "india" },
    { name: "indonesia" },
    { name: "iran" },
    { name: "iraq" },
    { name: "ireland" },
    { name: "israel" },
    { name: "italy" },
    { name: "jamaica" },
    { name: "japan" },
    { name: "jordan" },
    { name: "kazakhstan" },
    { name: "kenya" },
    { name: "kiribati" },
    { name: "kuwait" },
    { name: "kyrgyzstan" },
    { name: "laos" },
    { name: "latvia" },
    { name: "lebanon" },
    { name: "lesotho" },
    { name: "liberia" },
    { name: "libya" },
    { name: "liechtenstein" },
    { name: "lithuania" },
    { name: "luxembourg" },
    { name: "madagascar" },
    { name: "malawi" },
    { name: "malaysia" },
    { name: "maldives" },
    { name: "mali" },
    { name: "malta" },
    { name: "marshall islands" },
    { name: "mauritania" },
    { name: "mauritius" },
    { name: "mexico" },
    { name: "micronesia" },
    { name: "moldova" },
    { name: "monaco" },
    { name: "mongolia" },
    { name: "montenegro" },
    { name: "morocco" },
    { name: "mozambique" },
    { name: "myanmar" },
    { name: "namibia" },
    { name: "nauru" },
    { name: "nepal" },
    { name: "netherlands" },
    { name: "new zealand" },
    { name: "nicaragua" },
    { name: "niger" },
    { name: "nigeria" },
    { name: "north korea" },
    { name: "north macedonia" },
    { name: "norway" },
    { name: "oman" },
    { name: "pakistan" },
    { name: "palau" },
    { name: "panama" },
    { name: "papua new guinea" },
    { name: "paraguay" },
    { name: "peru" },
    { name: "philippines" },
    { name: "poland" },
    { name: "portugal" },
    { name: "qatar" },
    { name: "romania" },
    { name: "russia" },
    { name: "rwanda" },
    { name: "saint kitts and nevis" },
    { name: "saint lucia" },
    { name: "saint vincent and the grenadines" },
    { name: "samoa" },
    { name: "san marino" },
    { name: "sao tome and principe" },
    { name: "saudi arabia" },
    { name: "senegal" },
    { name: "serbia" },
    { name: "seychelles" },
    { name: "sierra leone" },
    { name: "singapore" },
    { name: "slovakia" },
    { name: "slovenia" },
    { name: "solomon islands" },
    { name: "somalia" },
    { name: "south africa" },
    { name: "south korea" },
    { name: "south sudan" },
    { name: "spain" },
    { name: "sri lanka" },
    { name: "sudan" },
    { name: "suriname" },
    { name: "sweden" },
    { name: "switzerland" },
    { name: "syria" },
    { name: "taiwan" },
    { name: "tajikistan" },
    { name: "tanzania" },
    { name: "thailand" },
    { name: "timor-leste" },
    { name: "togo" },
    { name: "tonga" },
    { name: "trinidad and tobago" },
    { name: "tunisia" },
    { name: "turkey" },
    { name: "turkmenistan" },
    { name: "tuvalu" },
    { name: "uganda" },
    { name: "ukraine" },
    { name: "united arab emirates" },
    { name: "united kingdom" },
    { name: "united states" },
    { name: "uruguay" },
    { name: "uzbekistan" },
    { name: "vanuatu" },
    { name: "vatican city" },
    { name: "venezuela" },
    { name: "vietnam" },
    { name: "yemen" },
    { name: "zambia" },
    { name: "zimbabwe" }
  ];

  constructor(
    private _userservice:UsersService,
    private router:Router,
    private routes:ActivatedRoute,
     private _dialog: MatDialog,
  private _snackbar: MatSnackBar,
  ) { }

  ngOnInit(): void {
    this.createuser();
    
    
   
    this.f['address'].get('current')?.valueChanges
      .subscribe(res => {
        if (this.f['address'].get('current')?.valid) {
          this.f['isaddsame'].enable()
        }
        else {
          this.f['isaddsame'].disable();
          this.f['isaddsame'].reset();
        }
      })


    this.f['isaddsame'].valueChanges
      .subscribe(res => {
        if (this.f['isaddsame'].value) {
          let val = this.f['address'].get('current')?.value;
          console.log(res)
          this.f['address'].get('permanent')?.patchValue(val, { emitEvent: false });
          this.f['address'].get('permanent')?.disable()
        }
        else{
          this.f['address'].get('permanent')?.reset();
          this.f['address'].get('permanent')?.enable()
        }
      })

      this.onusersubmit()

      this.onedit()



  }
  createuser() {
    this.userform = new FormGroup({
      username: new FormControl(null, [Validators.required]),
     // userId: new FormControl(null, [Validators.required]),
      userRole: new FormControl(null, [Validators.required]),
      profileDiscription: new FormControl(null, [Validators.required]),
      profileImg: new FormControl(null, [Validators.required]),
      experienceYears: new FormControl('3 to 5', [Validators.required]),
      isactive: new FormControl(false, [Validators.required]),
      skill: new FormArray([new FormControl(null, [Validators.required])]),
      address :new FormGroup({
        current:new FormGroup({
          city: new FormControl(null ,[Validators.required]),
          state: new FormControl(null ,[Validators.required]),
          country: new FormControl(null ,[Validators.required]),
          zipcode: new FormControl(null ,[Validators.required])
        }),
         permanent:new FormGroup({
          city: new FormControl(null ,[Validators.required]),
          state: new FormControl(null ,[Validators.required]),
          country: new FormControl(null ,[Validators.required]),
          zipcode: new FormControl(null ,[Validators.required])
        })
      }),
       isaddsame:new FormControl({ value: false, disabled: true })

    })

  
   

  }

  onedit(){
    this.routes.snapshot.paramMap.get('id')
    if(this.routes.snapshot.paramMap.get('id')){
      this.isinsditmode=true;
      this._userservice.getuserbyid(this.routes.snapshot.paramMap.get('id')!).subscribe({
        next:res=>{
          console.log(res)
          this.userform.patchValue({...res,skill:[]})
          this.skillarr.clear();
          res.skill.forEach((s)=>{
            console.log("Country from API:", res.address.current.country);
            this.skillarr.push(new FormControl(s,[Validators.required]))
          })
           this.checkaddsame()
        },
         error:err=>{
          console.log(err)
        }
      })
    }
   
  }

  onusersubmit(){
    console.log(this.userform)
    if(this.userform.valid){
      console.log(this.userform.value);
      this._userservice.adduser({...this.userform.value,userId:Math.floor(Math.random()*1000).toString()}).subscribe({
        next:res=>{
          console.log(res);
          this.router.navigate([`users/${res.userId}`],
            {
                queryParams:{
                ur:res.userRole
              }

            }
          )
         this._snackbar.open(`added successfully successfully with id ${res.username}`, 'ok')

        },
        error:err=>{
          console.log(err)
        }

    } ) 
    }
  }
  onUpdate(){
    if(this.userform.valid){
      console.log(this.userform.value);
      this._userservice.updateusewr({...this.userform.getRawValue(),userId:this.routes.snapshot.paramMap.get('id')!}).subscribe({
        next:res=>{
          console.log(res);
          this.router.navigate([`users/${res.userId}`],
            {   queryParams:{
                ur:res.userRole
              }
            }
          )
          this._snackbar.open(`updated successfully successfully ${this.routes.snapshot.paramMap.get('id')!}`, 'ok')
        },
        error:err=>{
          console.log(err)
        }
      })
    }
  }

  get f(){
    return this.userform.controls
  }

  get skillarr(){
    return this.userform.get('skill') as FormArray
  }

  addskill(){
    if(this.skillarr.length<5){
      this.skillarr.push(new FormControl(null,[Validators.required]))
    }
  }
  

  onskillremove(i:number){
    this.skillarr.removeAt(i)
  }

   checkaddsame() {
    const current = this.f['address'].get('current')?.value;
    const permanent = this.f['address'].get('permanent')?.value;
    if (this.f['address'].get('current')?.valid) {
      this.f['isaddsame']?.enable({ emitEvent: false })
    }
    const issame = JSON.stringify(current) === JSON.stringify(permanent)
    if (issame && this.f['address'].get('current')?.valid) {
      this.f['isaddsame'].setValue(true, { emitEvent: false });
      this.f['address'].get('permanent')?.disable({ emitEvent: false })
    }
  }


}
