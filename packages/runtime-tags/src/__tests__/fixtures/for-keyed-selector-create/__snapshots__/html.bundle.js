// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let rows = [
		{ id: "" },
		{ id: 1 },
		{ id: 2 }
	];
	let selected = null;
	_html(`<button class=fill>fill</button>${_el_mark($scope0_id, "a")}<button class=select>select</button>${_el_mark($scope0_id, "b")}<button class=clear>clear</button>${_el_mark($scope0_id, "c")}<button class=prepend>prepend</button>${_el_mark($scope0_id, "d")}<ul>`);
	_for_of(rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<li class=${row.id === selected ? "\"row active\"" : "row"}${_attr("data-active", selected === row.id)}>${_escape(row.id)}</li>${_el_mark($scope1_id, "a")}`);
		_scope($scope1_id, {});
	}, "id", $scope0_id, "e", 1, 1, 1, "</ul>", 1);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		f: rows,
		g: selected
	});
}, 1);
