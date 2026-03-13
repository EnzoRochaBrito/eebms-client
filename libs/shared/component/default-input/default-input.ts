import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { FormErrMessage, FormErrObj, FormErrType } from './input.error.types';

@Component({
  selector: 'default-input',
  imports: [ReactiveFormsModule],
  templateUrl: './default-input.html',
  styleUrl: './default-input.css',
})
export class DefaultInput implements OnInit, OnDestroy {
@Input() control!: FormControl
@Input() inputName!: String
@Input() inputType!: 'text' | 'password'
@Input() errMsg!: FormErrMessage;
errCode!: FormErrType | "";
controlSubscription!: Subscription

  ngOnInit(): void {
    this.controlSubscription = this.control.valueChanges.subscribe(()=>{
      if (this.control.invalid) {
        if (this.control.errors){
          this.errCode = Object.keys(this.control.errors)[0] as FormErrType
        }
      } else {
        this.errCode = '';
      }
    })
  }
  
  ngOnDestroy(): void {
    this.controlSubscription.unsubscribe()
  }
}
