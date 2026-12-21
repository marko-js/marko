// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let rows = [
		{ id: "" },
		{ id: 1 },
		{ id: 2 }
	];
	let selected = null;
	_html(`<button class=fill>fill</button>${_el_mark($scope0_id, "#button/0")}<button class=select>select</button>${_el_mark($scope0_id, "#button/1")}<button class=clear>clear</button>${_el_mark($scope0_id, "#button/2")}<button class=prepend>prepend</button>${_el_mark($scope0_id, "#button/3")}<ul>`);
	_for_of(selected == null ? rows : rows.slice(0, 2), (row) => {
		const $scope1_id = _scope_id();
		_html(`<li class=${row.id === selected ? "\"row active\"" : "row"}${_attr("data-active", selected === row.id)}>${_escape(row.id)}</li>${_el_mark($scope1_id, "#li/0")}`);
		_scope($scope1_id, {}, "__tests__/template.marko", "11:4");
	}, "id", $scope0_id, "#ul/4", 1, 1, 1, "</ul>", 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		rows,
		selected
	}, "__tests__/template.marko", 0, {
		rows: "1:6",
		selected: "2:6"
	});
}, 1);
