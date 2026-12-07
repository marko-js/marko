// child.marko
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let initial = input.value;
	_html(`<span class=child>${_text_mark($scope0_id, "a", input.value, _write_guard($scope0_reason, 0))}/${_escape(initial)}</span>`);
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
	let value = initialValue;
	let resolve = void 0;
	_html(`<button class=show>show</button>${_el_mark($scope0_id, "a")}<button class=pend>pend</button>${_el_mark($scope0_id, "b")}<button class=settle>settle</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<b>content</b>");
		_await($scope1_id, "a", value, (settled) => {
			const $scope2_id = _scope_id();
			_if(() => {}, $scope2_id, "a");
			_subscribe($show__closures, _scope($scope2_id, { c: settled }), "b0");
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "b1", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "b2");
	_script($scope0_id, "b3");
	_scope($scope0_id, {
		g: resolve,
		h: $show__closures,
		i: $value__closures
	});
}, 1);
