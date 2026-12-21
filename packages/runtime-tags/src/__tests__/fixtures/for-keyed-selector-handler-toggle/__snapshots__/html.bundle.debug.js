// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let $rendered;
	let selected = 1;
	let rows = [{
		id: 1,
		label: "a"
	}, {
		id: 2,
		label: "b"
	}];
	_html("<ul>");
	_for_of(rows, (row) => {
		const $scope1_id = _scope_id();
		$rendered = 1;
		_html(`<li${selected === row.id ? " class=danger" : ""}><button class=toggle>${_escape(row.label)}</button>${_el_mark($scope1_id, "#button/1")}</li>${_el_mark($scope1_id, "#li/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_scope($scope1_id, {
			"#LoopKey": row?.id,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "4:4", { "#LoopKey": ["row.id", "4:8"] });
	}, "id", $scope0_id, "#ul/0", 1, 0, 0, 0, 1);
	_html("</ul>");
	_scope($scope0_id, { selected: $rendered && selected }, "__tests__/template.marko", 0, { selected: "1:6" });
	_resume_branch($scope0_id);
}, 1);
