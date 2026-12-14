// template.marko
const $setup = [[["Pb", "a2"]]];
_shells({
	a2: "a2;D ;<p> </p>",
	a: [$setup, "; b%;<output></output><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_obj__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_obj__OR__input_title = _filled_guard($scope0_reason, 0), $fg__input_obj = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const item = input.obj ?? { t: input.title };
	_html(`<output></output>${_el_mark($scope0_id, "a")}`);
	_await($scope0_id, "b", input.value, (value) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", value, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</p>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 3);
	_script($scope0_id, "a0", 1, $fg__input_obj__OR__input_title);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "a1", (($fg__input_obj ? " e" : "") + ($fg__input_title ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && $ui__input_obj__OR__input_title && input.obj,
		f: _write_if($scope0_reason, 1) && $ui__input_obj__OR__input_title && input.title,
		i: item
	}) || ($fg__input_obj && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.obj, !_server_guard($scope0_reason, 1)), $fg__input_title && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 2)), $fg__input_obj__OR__input_title && _patch_write($scope0_id, "xi", item, !_server_guard($scope0_reason, 0)));
}, 1);
