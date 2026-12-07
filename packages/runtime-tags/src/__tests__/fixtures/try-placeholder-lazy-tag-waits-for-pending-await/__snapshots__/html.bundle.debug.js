// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let initial = input.value;
	_html(`<span class=child>${_text_mark($scope0_id, "#text/0", input.value, _write_guard($scope0_reason, 0))}/${_escape(initial)}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/child.marko", 0);
});

// template.marko
const initialValue = 1;
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	const $value__closures = new Set();
	let show = false;
	let value = initialValue;
	let resolve = void 0;
	_html(`<button class=show>show</button>${_el_mark($scope0_id, "#button/0")}<button class=pend>pend</button>${_el_mark($scope0_id, "#button/1")}<button class=settle>settle</button>${_el_mark($scope0_id, "#button/2")}`);
	_try($scope0_id, "#text/3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<b>content</b>");
		_await($scope1_id, "#text/0", value, (settled) => {
			const $scope2_id = _scope_id();
			_if(() => {
				if (show) {
					const $scope4_id = _scope_id();
					_set_scope_reason(2);
					const $childScope = _peek_scope_id();
					$Child_withLoadAssets({ value: settled });
					_scope($scope4_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", "15:6");
					return 0;
				}
			}, $scope2_id, "#text/0");
			_subscribe($show__closures, _scope($scope2_id, { settled }, "__tests__/template.marko", "14:4", { settled: "14:10" }), "__tests__/template.marko_2_show#0:4/subscribe");
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "11:2"), "__tests__/template.marko_1_value#0:5/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		resolve,
		"ClosureScopes:show/7": $show__closures,
		"ClosureScopes:value/8": $value__closures
	}, "__tests__/template.marko", 0, { resolve: "7:6" });
}, 1);
