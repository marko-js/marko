// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span class=child>${_text_mark($scope0_id, "#text/0", input.value, _write_guard($scope0_reason, 0))}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/child.marko", 0);
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let first = false;
	let show = false;
	_html(`<button class=first>first</button>${_el_mark($scope0_id, "#button/0")}<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (first) {
			const $scope2_id = _scope_id();
			$Child_withLoadAssets({ value: "first" });
			_scope($scope2_id, {}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_try($scope0_id, "#text/3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<b>content</b>");
		_if(() => {
			if (show) {
				const $scope4_id = _scope_id();
				$Child_withLoadAssets({ value: "second" });
				_scope($scope4_id, {}, "__tests__/template.marko", "13:4");
				return 0;
			}
		}, $scope1_id, "#text/0");
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "10:2"), "__tests__/template.marko/subscribe/show#1");
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		show,
		"ClosureScopes:show/6": $show__closures
	}, "__tests__/template.marko", 0, { show: "4:6" });
}, 1);
