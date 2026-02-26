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
    { name: "Afghanistan" },
    { name: "Albania" },
    { name: "Algeria" },
    { name: "Andorra" },
    { name: "Angola" },
    { name: "Antigua and Barbuda" },
    { name: "Argentina" },
    { name: "Armenia" },
    { name: "Australia" },
    { name: "Austria" },
    { name: "Azerbaijan" },
    { name: "Bahamas" },
    { name: "Bahrain" },
    { name: "Bangladesh" },
    { name: "Barbados" },
    { name: "Belarus" },
    { name: "Belgium" },
    { name: "Belize" },
    { name: "Benin" },
    { name: "Bhutan" },
    { name: "Bolivia" },
    { name: "Bosnia and Herzegovina" },
    { name: "Botswana" },
    { name: "Brazil" },
    { name: "Brunei" },
    { name: "Bulgaria" },
    { name: "Burkina Faso" },
    { name: "Burundi" },
    { name: "Cabo Verde" },
    { name: "Cambodia" },
    { name: "Cameroon" },
    { name: "Canada" },
    { name: "Central African Republic" },
    { name: "Chad" },
    { name: "Chile" },
    { name: "China" },
    { name: "Colombia" },
    { name: "Comoros" },
    { name: "Congo (Congo-Brazzaville)" },
    { name: "Costa Rica" },
    { name: "Croatia" },
    { name: "Cuba" },
    { name: "Cyprus" },
    { name: "Czech Republic" },
    { name: "Democratic Republic of the Congo" },
    { name: "Denmark" },
    { name: "Djibouti" },
    { name: "Dominica" },
    { name: "Dominican Republic" },
    { name: "Ecuador" },
    { name: "Egypt" },
    { name: "El Salvador" },
    { name: "Equatorial Guinea" },
    { name: "Eritrea" },
    { name: "Estonia" },
    { name: "Eswatini" },
    { name: "Ethiopia" },
    { name: "Fiji" },
    { name: "Finland" },
    { name: "France" },
    { name: "Gabon" },
    { name: "Gambia" },
    { name: "Georgia" },
    { name: "Germany" },
    { name: "Ghana" },
    { name: "Greece" },
    { name: "Grenada" },
    { name: "Guatemala" },
    { name: "Guinea" },
    { name: "Guinea-Bissau" },
    { name: "Guyana" },
    { name: "Haiti" },
    { name: "Honduras" },
    { name: "Hungary" },
    { name: "Iceland" },
    { name: "India" },
    { name: "Indonesia" },
    { name: "Iran" },
    { name: "Iraq" },
    { name: "Ireland" },
    { name: "Israel" },
    { name: "Italy" },
    { name: "Jamaica" },
    { name: "Japan" },
    { name: "Jordan" },
    { name: "Kazakhstan" },
    { name: "Kenya" },
    { name: "Kiribati" },
    { name: "Kuwait" },
    { name: "Kyrgyzstan" },
    { name: "Laos" },
    { name: "Latvia" },
    { name: "Lebanon" },
    { name: "Lesotho" },
    { name: "Liberia" },
    { name: "Libya" },
    { name: "Liechtenstein" },
    { name: "Lithuania" },
    { name: "Luxembourg" },
    { name: "Madagascar" },
    { name: "Malawi" },
    { name: "Malaysia" },
    { name: "Maldives" },
    { name: "Mali" },
    { name: "Malta" },
    { name: "Marshall Islands" },
    { name: "Mauritania" },
    { name: "Mauritius" },
    { name: "Mexico" },
    { name: "Micronesia" },
    { name: "Moldova" },
    { name: "Monaco" },
    { name: "Mongolia" },
    { name: "Montenegro" },
    { name: "Morocco" },
    { name: "Mozambique" },
    { name: "Myanmar" },
    { name: "Namibia" },
    { name: "Nauru" },
    { name: "Nepal" },
    { name: "Netherlands" },
    { name: "New Zealand" },
    { name: "Nicaragua" },
    { name: "Niger" },
    { name: "Nigeria" },
    { name: "North Korea" },
    { name: "North Macedonia" },
    { name: "Norway" },
    { name: "Oman" },
    { name: "Pakistan" },
    { name: "Palau" },
    { name: "Panama" },
    { name: "Papua New Guinea" },
    { name: "Paraguay" },
    { name: "Peru" },
    { name: "Philippines" },
    { name: "Poland" },
    { name: "Portugal" },
    { name: "Qatar" },
    { name: "Romania" },
    { name: "Russia" },
    { name: "Rwanda" },
    { name: "Saint Kitts and Nevis" },
    { name: "Saint Lucia" },
    { name: "Saint Vincent and the Grenadines" },
    { name: "Samoa" },
    { name: "San Marino" },
    { name: "Sao Tome and Principe" },
    { name: "Saudi Arabia" },
    { name: "Senegal" },
    { name: "Serbia" },
    { name: "Seychelles" },
    { name: "Sierra Leone" },
    { name: "Singapore" },
    { name: "Slovakia" },
    { name: "Slovenia" },
    { name: "Solomon Islands" },
    { name: "Somalia" },
    { name: "South Africa" },
    { name: "South Korea" },
    { name: "South Sudan" },
    { name: "Spain" },
    { name: "Sri Lanka" },
    { name: "Sudan" },
    { name: "Suriname" },
    { name: "Sweden" },
    { name: "Switzerland" },
    { name: "Syria" },
    { name: "Taiwan" },
    { name: "Tajikistan" },
    { name: "Tanzania" },
    { name: "Thailand" },
    { name: "Timor-Leste" },
    { name: "Togo" },
    { name: "Tonga" },
    { name: "Trinidad and Tobago" },
    { name: "Tunisia" },
    { name: "Turkey" },
    { name: "Turkmenistan" },
    { name: "Tuvalu" },
    { name: "Uganda" },
    { name: "Ukraine" },
    { name: "United Arab Emirates" },
    { name: "United Kingdom" },
    { name: "United States" },
    { name: "Uruguay" },
    { name: "Uzbekistan" },
    { name: "Vanuatu" },
    { name: "Vatican City" },
    { name: "Venezuela" },
    { name: "Vietnam" },
    { name: "Yemen" },
    { name: "Zambia" },
    { name: "Zimbabwe" }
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
    this.onusersubmit()
    
   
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
            this.skillarr.push(new FormControl(s,[Validators.required]))
            this.checkaddsame()
          })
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
          this.router.navigate(['users'])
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
      this._userservice.updateusewr({...this.userform.value,userId:this.routes.snapshot.paramMap.get('id')!}).subscribe({
        next:res=>{
          console.log(res);
          this.router.navigate(['users'])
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
