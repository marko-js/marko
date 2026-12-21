// tags/child.marko
let id = 0;
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_script($scope0_id, "__tests__/tags/child.marko/effect/input#0", 0);
	_scope($scope0_id, { input }, "__tests__/tags/child.marko", 0, { input: 0 });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $el_getter = _hoist($scope0_id, "__tests__/template.marko/getter/$el#1");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_if(() => {
				if (input.show) {
					const $scope2_id = _scope_id();
					const $el = _el($scope2_id, "__tests__/template.marko/getter/$el#0");
					_html(`<div></div>${_el_mark($scope2_id, "#div/0")}`);
					child_default({ value: $el });
					_scope($scope2_id, {}, "__tests__/template.marko", "2:4");
					return 0;
				}
			}, $scope1_id, "#text/0", 1, $wg__input_show, 0, 0, 1);
			_scope($scope1_id, { _: $wi__input_show && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $wg__input_show);
	child_default({ value: $el_getter });
	_html("<hr>");
	_if(() => {
		if (true) {
			const $scope3_id = _scope_id();
			_html(`<div></div>${_el_mark($scope3_id, "#div/0")}`);
			_scope($scope3_id, {}, "__tests__/template.marko", "19:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, 0, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#2", $wg__input_show);
	$wi__input_show && _scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
