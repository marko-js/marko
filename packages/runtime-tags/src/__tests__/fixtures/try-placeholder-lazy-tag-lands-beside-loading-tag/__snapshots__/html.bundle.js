// first.marko
var first_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	_html("<span class=first>first</span>");
});

// second.marko
var second_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_html("<span class=second>second</span>");
});

// template.marko
withLoadAssets(() => first_default, "a", flush, "_a");
withLoadAssets(() => second_default, "b", flush, "_b", [{
	type: "on-click",
	selector: "#load"
}]);
var template_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = /* @__PURE__ */ new Set();
	_html(`<button id=show>show</button>${_el_mark($scope0_id, "a")}<button id=load>load</button>`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {}, $scope1_id, "a");
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "c0");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "c1");
	_script($scope0_id, "c2");
	_scope($scope0_id, { d: $show__closures });
}, 1);
