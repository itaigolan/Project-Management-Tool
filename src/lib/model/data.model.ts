export interface Task {
	description: string;
	order: number;
	state: string;
}

export interface Column {
	name: string;
	taskList: Array<Task>;
}
