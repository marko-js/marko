// child.marko
_shells({ a: "a !; D ;<button class=go> </button>" });
var child_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let go = _action($scope0_id, "a0");
	_html(`<button class=go>${_text_mark($scope0_id, "b", go.pending ? "pending" : "idle")}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", go);
	_scope($scope0_id, { c: go });
});

// template.marko
withLoadAssets(() => child_default, "a", flush, "_a");
_shells({ b: "b !b0; b bD l%;<button class=open>open</button><a href=/next>next</a><p> </p><!><!>" });
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let status = input.status;
	_html(`<button class=open>open</button>${_el_mark($scope0_id, "a")}<a href=/next>next</a>${_el_mark($scope0_id, "b")}<p>${_text_mark($scope0_id, "c", status)}</p>`);
	_if(() => {}, $scope0_id, "d");
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", status, 1, $scope0_reason, 0);
	_scope($scope0_id, { i: status });
}, 1);
