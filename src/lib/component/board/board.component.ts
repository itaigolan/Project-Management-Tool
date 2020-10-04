import { Component, Input, OnInit } from '@angular/core';

@Component({
	selector: 'app-board',
	templateUrl: './board.component.html',
	styleUrls: ['./board.component.scss']
})
export class BoardComponent implements OnInit {

	@Input() boardName = '';
	columns = [
		{ name: 'Prioritized', taskList: [{ description: 'Work', order: 0, state: 'Here' }] },
		{ name: 'Ongoing', taskList: [{ description: 'Test', order: 0, state: 'Here' }] },
		{ name: 'Done', taskList: [] }
	];

	constructor() { }

	ngOnInit(): void {
	}

}
