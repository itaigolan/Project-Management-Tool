export const BoardMock = {
	id: '1',
	name: 'Project Board',
	columns: [
		{
			id: '1', name: 'Prioritized', taskList: [
				{ id: '1', description: 'Work', order: 0 },
				{ id: '2', description: 'Walk', order: 0 }
			]
		},
		{ id: '2', name: 'Ongoing', taskList: [{ id: '3', description: 'Test', order: 0 }] },
		{ id: '3', name: 'Done', taskList: [] }
	]
};
