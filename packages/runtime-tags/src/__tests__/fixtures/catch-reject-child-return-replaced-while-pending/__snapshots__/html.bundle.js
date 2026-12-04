// tags/child.marko
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>inc</button>${_el_mark($scope0_id, "a")}`);
	const $return = Promise.reject(/* @__PURE__ */ new Error("fail"));
	_script($scope0_id, "b0");
	_scope($scope0_id, { b: n });
	return $return;
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		const $childScope = _peek_scope_id();
		let v = child_default({});
		_var($scope1_id, "b", $childScope, "a0");
		_await($scope1_id, "c", v, (x) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "a", x)}</p>`);
			_script($scope3_id, "a1");
			_scope($scope3_id, { c: x });
		});
		_scope($scope1_id, { a: _existing_scope($childScope) });
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`caught ${_text_mark($scope2_id, "a", err.message, _write_guard($scope2_reason, 0) * 2)}`);
		_write_if($scope2_reason, 0) && _scope($scope2_id, {});
	}, 0, "a2");
}, 1);
