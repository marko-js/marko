// template.marko
const $setup = [[["Pa", "a3"]]];
_shells({
	a2: "a2;D ;<p> </p>",
	a3: "a3;D ;<p> </p>",
	a: [$setup, ";b%bD l%;<!><!><form method=POST action=/save><input name=text></form><!><!>"],
	a1: [[[["Pa", "a2"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_created = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.shown, (shown) => {
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", shown, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_scope($scope2_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "b", input.text, 0, 1, $scope0_reason, 1)} name=text>${_el_mark($scope0_id, "b", _write_guard($scope0_reason, 1))}</form>`);
	_if(() => {
		if (input.created) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.created, (created) => {
				const $scope3_id = _scope_id();
				_html(`<p>${_text_mark($scope3_id, "a", created, $wg__input_created, $scope0_reason, 2)}</p>`);
				_scope($scope3_id, {});
			}, 1, 0, 0, 0, $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_write_if($scope0_reason, 2) && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", 1, $wg__input_created, 1, 0, 0, ["a1"], $scope0_reason, 2);
	_scope($scope0_id, {});
}, 1);
