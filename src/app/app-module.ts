import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MainPageModuleModule} from './shared/modules/main-page-module/main-page-module-module';

@NgModule({
  declarations: [App],
  imports: [BrowserModule, AppRoutingModule, NgbModule, MainPageModuleModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
