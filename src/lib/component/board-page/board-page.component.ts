import { Component, OnInit } from '@angular/core';

import { BoardMock } from '../../mocks/index';
import { Board } from '../../model/index';

@Component({
	selector: 'app-board-page',
	templateUrl: './board-page.component.html',
	styleUrls: ['./board-page.component.scss']
})
export class BoardPageComponent implements OnInit {

	public board: Board = BoardMock;

	constructor() { }

	ngOnInit(): void {
	}

}
