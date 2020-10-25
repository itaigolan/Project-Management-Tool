export interface Board {
	id: string;
	name: string;
	columns: Array<Column>;
}

export interface Column {
	id: string;
	name: string;
	taskList: Array<Task>;
}

export interface Task {
	id: string;
	description: string;
	order: number;
}

export interface User {
	id: string;
	boards: Array<Board>;
}
