import { Component, Inject, InjectionToken, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getc',
  templateUrl: './getc.component.html',
  styleUrls: ['./getc.component.scss']
})
export class GetcComponent implements OnInit {
msg!:string
  constructor(
    private _configres:MatDialogRef<GetcComponent>,
    @Inject(MAT_DIALOG_DATA) private _configdata:string
  ) { }

  ngOnInit(): void {
    this.msg=this._configdata
  }
   onClose(res:boolean){
    this._configres.close(res)
    console.log(res)
  }
  
  }




