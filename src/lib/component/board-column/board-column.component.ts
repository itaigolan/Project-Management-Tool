import { Component, Input, OnInit } from '@angular/core';

import { Column } from '../../model/index';

@Component({
	selector: 'app-board-column',
	templateUrl: './board-column.component.html',
	styleUrls: ['./board-column.component.scss']
})
export class BoardColumnComponent implements OnInit {

	@Input() column: Column;

	constructor() { }

	ngOnInit(): void {
	}

}
