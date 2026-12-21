// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let $rendered;
	let selected = void 0;
	let enabled = true;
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
		$rendered = 1;
		_html(`<tr${selected === row.id ? " class=danger" : ""}><td><button class=select>${_escape(row.label)}</button>${_el_mark($scope1_id, "b")}</td></tr>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_scope($scope1_id, {
			M: row?.id,
			_: _scope_with_id($scope0_id)
		});
	}, "id", $scope0_id, "a", 1, 0, 0, 0, 1);
	_html(`</tbody></table><button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: $rendered && selected,
		d: enabled
	});
}, 1);
