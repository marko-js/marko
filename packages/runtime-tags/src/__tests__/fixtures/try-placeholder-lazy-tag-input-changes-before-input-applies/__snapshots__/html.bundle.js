// child.marko
const applied = [];
function apply(value) {
	applied.push(value);
	return applied.join();
}
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_value = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let initial = input.value;
	_html(`<span class=child>${_text_mark($scope0_id, "a", input.value, $wg__input_value)}/${_escape(initial)}</span><span class=applied>${_text_mark($scope0_id, "c", apply(input.value), $wg__input_value)}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
withLoadAssets(() => child_default, "a", flush, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	const $show__closures = /* @__PURE__ */ new Set();
	let count = 1;
	_html(`<button class=first>first</button>${_el_mark($scope0_id, "a")}<button class=show>show</button>${_el_mark($scope0_id, "b")}<button class=inc>inc</button>${_el_mark($scope0_id, "c")}`);
	_if(() => {}, $scope0_id, "d");
	_try($scope0_id, "e", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {}, $scope1_id, "a");
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "b1");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "b2");
	_script($scope0_id, "b3");
	_scope($scope0_id, {
		h: count,
		j: $count__closures,
		i: $show__closures
	});
}, 1);
