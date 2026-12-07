// child.marko
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span class=child>${_text_mark($scope0_id, "a", input.value, _write_guard($scope0_reason, 0))}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
withLoadAssets(() => child_default, "a", flush, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = /* @__PURE__ */ new Set();
	let show = false;
	_html(`<button class=first>first</button>${_el_mark($scope0_id, "a")}<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {}, $scope0_id, "c");
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<b>content</b>");
		_if(() => {}, $scope1_id, "a");
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "b0");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "b1");
	_script($scope0_id, "b2");
	_scope($scope0_id, {
		f: show,
		g: $show__closures
	});
}, 1);
