// tags/target.marko
var target_default = _template("__tests__/tags/target.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div id=a class=${input.open ? "light" : "dark"} style=${input.open ? "color:red" : "color:blue"}></div>${_el_mark($scope0_id, "#div/0", _write_guard($scope0_reason, 0))}`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/target.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	let active = false;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "#button/0")}<button id=activate>activate</button>${_el_mark($scope0_id, "#button/1")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	target_default({ open });
	_if(() => {
		if (active) {
			const $scope1_id = _scope_id();
			_portal_class("#a", "extra");
			_portal_style_item("#a", "--x", "1");
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", 1, { "Portal:0": "#a" }, 0, "Portal:0");
			_scope($scope1_id, {}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/3");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		open,
		active,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		open: "1:6",
		active: "2:6"
	});
}, 1);
