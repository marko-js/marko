// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let selected = undefined;
	let rows = [
		{
			id: 1,
			label: "a"
		},
		{
			id: 2,
			label: "b"
		},
		{
			id: 3,
			label: "c"
		}
	];
	_html("<table><tbody>");
	_for_of(rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<tr${selected === row.id ? " class=danger" : ""}><td><button class=select>${_text_mark($scope1_id, "#text/2", row.label)}</button>${_el_mark($scope1_id, "#button/1")}</td></tr>${_el_mark($scope1_id, "#tr/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, { "#LoopKey": row?.id }, "__tests__/template.marko", "5:4", { "#LoopKey": ["row.id", "5:8"] });
	}, "id", $scope0_id, "#tbody/0", 1, 1, 1, "</tbody>", 1);
	_html(`</table><button class=remove>remove selected</button>${_el_mark($scope0_id, "#button/1")}<button class=rotate>rotate</button>${_el_mark($scope0_id, "#button/2")}<button class=clear>clear</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		selected,
		rows
	}, "__tests__/template.marko", 0, {
		selected: "1:6",
		rows: "2:6"
	});
}, 1);
