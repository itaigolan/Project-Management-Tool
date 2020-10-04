import { Component, Input, OnInit } from '@angular/core';

import { Task } from '../../model/index';

@Component({
	selector: 'app-board-column',
	templateUrl: './board-column.component.html',
	styleUrls: ['./board-column.component.scss']
})
export class BoardColumnComponent implements OnInit {

	@Input() columnTitle = '';
	taskList: Array<Task> = [{description: 'Work', order: 0, state: 'Here'}, {description: 'Working Here', order: 0, state: 'Here'}];

	constructor() { }

	ngOnInit(): void {
	}

}
