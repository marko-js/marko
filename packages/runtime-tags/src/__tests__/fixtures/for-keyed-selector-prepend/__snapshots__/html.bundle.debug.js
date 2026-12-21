// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let rows = [{
		id: 1,
		label: "a"
	}, {
		id: 2,
		label: "b"
	}];
	let selected = 1;
	let nextId = 3;
	_html(`<button class=add>add</button>${_el_mark($scope0_id, "#button/0")}<ul>`);
	_for_of(rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<li${selected === row.id ? " class=danger" : ""}>${_text_mark($scope1_id, "#text/1", row.label)}</li>${_el_mark($scope1_id, "#li/0")}`);
		_scope($scope1_id, { "#LoopKey": row?.id }, "__tests__/template.marko", "10:4", { "#LoopKey": ["row.id", "10:8"] });
	}, "id", $scope0_id, "#ul/1", 1, 1, 1, "</ul>", 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		rows,
		selected,
		nextId
	}, "__tests__/template.marko", 0, {
		rows: "1:6",
		selected: "2:6",
		nextId: "3:6"
	});
}, 1);
