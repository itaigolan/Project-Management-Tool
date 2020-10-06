export interface Board {
	name: string;
	columns: Array<Column>;
}

export interface Column {
	name: string;
	taskList: Array<Task>;
}

export interface Task {
	description: string;
	order: number;
	state: string;
}
