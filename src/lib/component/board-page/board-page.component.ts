import { Component, OnInit } from '@angular/core';

import { Board } from '../../model/index';

@Component({
	selector: 'app-board-page',
	templateUrl: './board-page.component.html',
	styleUrls: ['./board-page.component.scss']
})
export class BoardPageComponent implements OnInit {

	board: Board = {
		name: 'Project Board',
		columns: [
			{ name: 'Prioritized', taskList: [{ description: 'Work', order: 0, state: 'Here' }, { description: 'Walk', order: 0, state: 'Here' }] },
			{ name: 'Ongoing', taskList: [{ description: 'Test', order: 0, state: 'Here' }] },
			{ name: 'Done', taskList: [] }
		]
	};

	constructor() { }

	ngOnInit(): void {
	}

}
