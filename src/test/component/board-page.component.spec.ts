import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
	BoardColumnComponent,
	BoardComponent,
	BoardPageComponent,
	NavBarComponent,
	TaskCardComponent,
} from '../../lib/component/index';

describe('BoardPageComponent', () => {
	let component: BoardPageComponent;
	let fixture: ComponentFixture<BoardPageComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [
				BoardColumnComponent,
				BoardComponent,
				BoardPageComponent,
				NavBarComponent,
				TaskCardComponent,
			]
		})
		.compileComponents();
	});

	beforeEach(() => {
		fixture = TestBed.createComponent(BoardPageComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
