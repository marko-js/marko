// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	const $return = Promise.resolve(n);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_scope($scope0_id, { n }, "__tests__/tags/child.marko", 0, { n: "1:6" });
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	let v = child_default({});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/v#0");
	_await($scope0_id, "#text/2", v, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", x)}</p>`);
		_script($scope1_id, "__tests__/template.marko/effect/x#1");
		_scope($scope1_id, { x }, "__tests__/template.marko", "2:2", { x: "2:8" });
	});
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
