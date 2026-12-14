// tags/target.marko
var target_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div id=a class=${input.open ? "light" : "dark"} style=${input.open ? "color:red" : "color:blue"}></div>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	let active = false;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "a")}<button id=activate>activate</button>${_el_mark($scope0_id, "b")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	target_default({ open });
	_if(() => {}, $scope0_id, "d");
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		e: open,
		f: active,
		c: _existing_scope($childScope)
	});
}, 1);
