import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoardColumnComponent, BoardComponent, TaskCardComponent } from '../../lib/component/index';

describe('BoardComponent', () => {
	let component: BoardComponent;
	let fixture: ComponentFixture<BoardComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [ BoardColumnComponent, BoardComponent, TaskCardComponent ]
		})
		.compileComponents();
	});

	beforeEach(() => {
		fixture = TestBed.createComponent(BoardComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
