// child.marko
const applied = [];
function apply(value) {
	applied.push(value);
	return applied.join();
}
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_value = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let initial = input.value;
	_html(`<span class=child>${_text_mark($scope0_id, "#text/0", input.value, $wg__input_value)}/${_escape(initial)}</span><span class=applied>${_text_mark($scope0_id, "#text/2", apply(input.value), $wg__input_value)}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/child.marko", 0);
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	const $show__closures = new Set();
	let first = false;
	let show = false;
	let count = 1;
	_html(`<button class=first>first</button>${_el_mark($scope0_id, "#button/0")}<button class=show>show</button>${_el_mark($scope0_id, "#button/1")}<button class=inc>inc</button>${_el_mark($scope0_id, "#button/2")}`);
	_if(() => {
		if (first) {
			const $scope3_id = _scope_id();
			$Child_withLoadAssets({ value: 0 });
			_scope($scope3_id, {}, "__tests__/template.marko", "9:2");
			return 0;
		}
	}, $scope0_id, "#text/3");
	_try($scope0_id, "#text/4", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(2);
				const $childScope = _peek_scope_id();
				$Child_withLoadAssets({ value: count });
				_subscribe($count__closures, _scope($scope2_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", "14:4"), "__tests__/template.marko_2_count#0:7/subscribe", 0);
				return 0;
			}
		}, $scope1_id, "#text/0");
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "12:2"), "__tests__/template.marko_1_show#0:6/subscribe");
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko_4*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/9": $count__closures,
		"ClosureScopes:show/8": $show__closures
	}, "__tests__/template.marko", 0, { count: "5:6" });
}, 1);
