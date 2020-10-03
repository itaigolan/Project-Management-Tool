import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-board-column',
  templateUrl: './board-column.component.html',
  styleUrls: ['./board-column.component.scss']
})
export class BoardColumnComponent implements OnInit {

  @Input() columnTitle = '';
  constructor() { }

  ngOnInit(): void {
  }

}
