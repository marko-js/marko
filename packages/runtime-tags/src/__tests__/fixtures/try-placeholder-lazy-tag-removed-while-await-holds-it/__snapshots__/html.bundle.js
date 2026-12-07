// child.marko
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span class=child>${_text_mark($scope0_id, "a", input.value, _write_guard($scope0_reason, 0))}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
const initialValue = 1;
withLoadAssets(() => child_default, "a", flush, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = /* @__PURE__ */ new Set();
	const $value__closures = /* @__PURE__ */ new Set();
	const $on__closures = /* @__PURE__ */ new Set();
	let show = false;
	let value = initialValue;
	_html(`<button class=off>off</button>${_el_mark($scope0_id, "a")}<button class=show>show</button>${_el_mark($scope0_id, "b")}<button class=pend>pend</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<b>content</b>");
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", value, (settled) => {
					const $scope3_id = _scope_id();
					_if(() => {}, $scope3_id, "a");
					_subscribe($show__closures, _scope($scope3_id, { c: settled }), "b0");
				});
				_subscribe($value__closures, _scope($scope2_id, {}), "b1", 0);
				return 0;
			}
		}, $scope1_id, "a");
		_subscribe($on__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "b2");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "b3");
	_script($scope0_id, "b4");
	_scope($scope0_id, {
		f: show,
		g: value,
		i: $show__closures,
		j: $value__closures,
		h: $on__closures
	});
}, 1);
