import { DragDropModule } from '@angular/cdk/drag-drop';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import {
	AppComponent,
	BoardComponent,
	BoardPageComponent,
	NavBarComponent,
	TaskCardComponent
} from './component/index';

@NgModule({
	declarations: [
		AppComponent,
		BoardComponent,
		BoardPageComponent,
		NavBarComponent,
		TaskCardComponent,
	],
	imports: [
		AppRoutingModule,
		BrowserModule,
		DragDropModule,
	],
	providers: [],
	bootstrap: [AppComponent]
})
export class AppModule { }
