// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span class=child>${_text_mark($scope0_id, "#text/0", input.value, _write_guard($scope0_reason, 0))}</span>`);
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
	const $on__closures = new Set();
	let on = true;
	let show = false;
	let value = initialValue;
	_html(`<button class=off>off</button>${_el_mark($scope0_id, "#button/0")}<button class=show>show</button>${_el_mark($scope0_id, "#button/1")}<button class=pend>pend</button>${_el_mark($scope0_id, "#button/2")}`);
	_try($scope0_id, "#text/3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<b>content</b>");
		_if(() => {
			if (on) {
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", value, (settled) => {
					const $scope3_id = _scope_id();
					_if(() => {
						if (show) {
							const $scope5_id = _scope_id();
							_set_scope_reason(2);
							const $childScope = _peek_scope_id();
							$Child_withLoadAssets({ value: settled });
							_scope($scope5_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", "16:8");
							return 0;
						}
					}, $scope3_id, "#text/0");
					_subscribe($show__closures, _scope($scope3_id, { settled }, "__tests__/template.marko", "15:6", { settled: "15:12" }), "__tests__/template.marko_3_show#0:5/subscribe");
				});
				_subscribe($value__closures, _scope($scope2_id, {}, "__tests__/template.marko", "14:4"), "__tests__/template.marko_2_value#0:6/subscribe", 0);
				return 0;
			}
		}, $scope1_id, "#text/0");
		_subscribe($on__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "11:2"), "__tests__/template.marko_1_on#0:4/subscribe");
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko_4*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		show,
		value,
		"ClosureScopes:show/8": $show__closures,
		"ClosureScopes:value/9": $value__closures,
		"ClosureScopes:on/7": $on__closures
	}, "__tests__/template.marko", 0, {
		show: "6:6",
		value: "7:6"
	});
}, 1);
