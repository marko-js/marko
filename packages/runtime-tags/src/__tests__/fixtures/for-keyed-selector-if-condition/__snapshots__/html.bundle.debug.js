// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let selected = 1;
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
	_html("<ul>");
	_for_of(rows, (row) => {
		const $scope1_id = _scope_id();
		_html("<li>");
		_if(() => {
			if (selected === row.id) {
				const $scope2_id = _scope_id();
				_html("<strong>*</strong>");
				_scope($scope2_id, {}, "__tests__/template.marko", "6:8");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
		_html(`<button class=select>${_escape(row.label)}</button>${_el_mark($scope1_id, "#button/1")}</li>`);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_scope($scope1_id, {
			"#LoopKey": row?.id,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "4:4", { "#LoopKey": ["row.id", "4:8"] });
	}, "id", $scope0_id, "#ul/0", 1, 0, 0, 0, 1);
	_html("</ul>");
}, 1);
