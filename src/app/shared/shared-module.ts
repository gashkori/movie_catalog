import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopNavigation } from './top-navigation/top-navigation';



@NgModule({
  declarations: [TopNavigation],
  imports: [
    CommonModule
  ],
  exports: [TopNavigation]
})
export class SharedModule { }
