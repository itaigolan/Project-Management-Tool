import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import {
	AppComponent,
	BoardColumnComponent,
	BoardComponent,
	BoardPageComponent,
	NavBarComponent,
	TaskCardComponent
} from './component/index';

@NgModule({
	declarations: [
		AppComponent,
		BoardComponent,
		BoardColumnComponent,
		BoardPageComponent,
		NavBarComponent,
		TaskCardComponent,
	],
	imports: [
		AppRoutingModule,
		BrowserModule,
	],
	providers: [],
	bootstrap: [AppComponent]
})
export class AppModule { }
