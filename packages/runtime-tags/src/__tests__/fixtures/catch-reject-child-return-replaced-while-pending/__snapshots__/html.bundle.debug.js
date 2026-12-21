// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	const $return = n ? Promise.resolve(n) : Promise.reject(new Error("fail"));
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_scope($scope0_id, { n }, "__tests__/tags/child.marko", 0, { n: "1:6" });
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		const $childScope = _peek_scope_id();
		let v = child_default({});
		_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/v#0");
		_await($scope1_id, "#text/2", v, (x) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "#text/0", x)}</p>`);
			_script($scope3_id, "__tests__/template.marko/effect/x#2");
			_scope($scope3_id, { x }, "__tests__/template.marko", "3:4", { x: "3:10" });
		});
		_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "1:2");
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`caught ${_text_mark($scope2_id, "#text/0", err.message, _write_guard($scope2_reason, 0) * 2)}`);
		_write_if($scope2_reason, 0) && _scope($scope2_id, {}, "__tests__/template.marko", "7:4");
	}, 0, "__tests__/template.marko/content#1");
}, 1);
