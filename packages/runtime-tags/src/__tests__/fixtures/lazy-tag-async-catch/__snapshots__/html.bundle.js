// child.marko
var child_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { c: count });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush$1, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", rejectAfter(/* @__PURE__ */ new Error("nope"), 1), (v) => {
			_scope_id();
			_html(_escape(v));
		}, 0);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		$Child_withLoadAssets({});
		_await($scope2_id, "c", resolveAfter("first", 2), (v) => {
			_scope_id();
			_html(_escape(v));
		}, 0);
		_await($scope2_id, "d", resolveAfter("caught", 6), (v) => {
			_scope_id();
			_html(_escape(v));
		}, 0);
	}, 0, "b0");
	_await($scope0_id, "b", resolveAfter("tail", 4), (v) => {
		_scope_id();
		_html(_escape(v));
	}, 0);
}, 1);
