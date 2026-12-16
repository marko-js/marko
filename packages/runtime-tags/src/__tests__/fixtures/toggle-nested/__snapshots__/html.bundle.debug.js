// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_value = _write_guard($scope0_reason, 4), $wg__input_value2 = _write_guard($scope0_reason, 5), $wg__input_show = _write_guard($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 3), $wi__input_value = _write_if($scope0_reason, 4), $wi__input_value2 = _write_if($scope0_reason, 5), $wi__input_show__OR__input_value1__OR__input_value = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $value__closures;
	let $value2__closures;
	_html("<div>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$value__closures ||= new Set();
			$value2__closures ||= new Set();
			_if(() => {
				if (input.value1) {
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "#text/0", input.value1, $wg__input_value)}</span>`);
					_write_if($scope0_reason, 0) && _subscribe($wi__input_value && $value__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:6"), "__tests__/template.marko_2_value1#0:4/subscribe", $wg__input_value);
					return 0;
				}
			}, $scope1_id, "#text/0", $wg__input_value, $wg__input_value, 0, 0, 1);
			_if(() => {
				if (input.value2) {
					const $scope3_id = _scope_id();
					_html(`<span>${_text_mark($scope3_id, "#text/0", input.value2, $wg__input_value2)}</span>`);
					_write_if($scope0_reason, 1) && _subscribe($wi__input_value2 && $value2__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:6"), "__tests__/template.marko_3_value2#0:5/subscribe", $wg__input_value2);
					return 0;
				}
			}, $scope1_id, "#text/1", $wg__input_value2, $wg__input_value2, 0, 0, 1);
			$wi__input_show__OR__input_value1__OR__input_value && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#div/0", _write_guard($scope0_reason, 2), $wg__input_show, $wg__input_show, "</div>");
	$wi__input_show__OR__input_value1__OR__input_value && _scope($scope0_id, {
		value1: $wi__input_show && input.value1,
		value2: $wi__input_show && input.value2,
		"ClosureScopes:value1/6": $wi__input_value && $value__closures,
		"ClosureScopes:value2/7": $wi__input_value2 && $value2__closures
	}, "__tests__/template.marko", 0, {
		value1: "1:15",
		value2: "1:23"
	});
}, 1);
