// child.marko
function fail() {
	throw new Error("setup failed");
}
var child_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	const message = fail();
	_html(`<span class=child>${_escape(message)}</span>`);
});

// template.marko
withLoadAssets(() => child_default, "a", flush, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = /* @__PURE__ */ new Set();
	_html(`<button>show</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {}, $scope2_id, "a");
			_subscribe($show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "b0");
		}, void 0, (err) => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`<i>caught ${_text_mark($scope4_id, "a", err.message, _write_guard($scope4_reason, 0) * 2)}</i>`);
			_write_if($scope4_reason, 0) && _scope($scope4_id, {});
		}, 0, "b1");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "b2");
	_script($scope0_id, "b3");
	_scope($scope0_id, { d: $show__closures });
}, 1);
