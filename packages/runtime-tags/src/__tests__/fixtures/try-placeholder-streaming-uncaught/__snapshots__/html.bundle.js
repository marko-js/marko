// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = /* @__PURE__ */ new Set();
	const $count__closures = /* @__PURE__ */ new Set();
	let value = resolveAfter("document", 1);
	let count = 0;
	_html(`<button>reject</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", value, (text) => {
			const $scope3_id = _scope_id();
			_html(_text_mark($scope3_id, "a", text));
			_scope($scope3_id, {});
		});
		_html(`<button>${_text_mark($scope1_id, "c", count)}</button>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a0");
		_subscribe($count__closures, _subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1"), "a2");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "a3");
	_script($scope0_id, "a4");
	_scope($scope0_id, {
		d: count,
		e: $value__closures,
		f: $count__closures
	});
}, 1);
