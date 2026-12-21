// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $b_getter = _hoist($scope0_id, "__tests__/template.marko/getter/b#0");
	const $b_scope = _peek_scope_id();
	let a = _dynamic_tag($scope0_id, "#text/0", $b_getter, {}, 0, 0, 1, 1);
	_var($scope0_id, "#scopeOffset/1", $b_scope, "__tests__/template.marko/var/a#1");
	const $a_scope = _peek_scope_id();
	let b = _dynamic_tag($scope0_id, "#text/2", a, {}, 0, 0, 1, 1);
	_var($scope0_id, "#scopeOffset/3", $a_scope, "__tests__/template.marko/var/b#2");
	_scope($scope0_id, { b }, "__tests__/template.marko", 0, { b: "2:7" });
	_debug_assert_hoist(b);
}, 1);
