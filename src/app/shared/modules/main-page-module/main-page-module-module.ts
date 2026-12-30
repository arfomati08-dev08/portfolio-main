import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainComponent } from '../../../views/main-component/main-component';

@NgModule({
  declarations: [MainComponent],
  imports: [CommonModule],
  exports: [MainComponent],
})
export class MainPageModuleModule {}
