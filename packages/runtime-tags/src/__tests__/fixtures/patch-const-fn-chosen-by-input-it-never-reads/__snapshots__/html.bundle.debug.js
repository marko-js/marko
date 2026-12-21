// template.marko
const $template = "<pre></pre>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<pre></pre>" });
function $fn2() {
	return "b";
}
_resume("__tests__/template.marko/fn/$fn2#1", $fn2);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_y__OR__input_x = _filled_guard($scope0_reason, 0), $fg__input_y = _filled_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 2));
	const fn = input.y > 0 ? _bind_resume(() => "a:" + input.x, "__tests__/template.marko/fn/$fn#0", $scope0_id) : $fn2;
	_html(`<pre></pre>${_el_mark($scope0_id, "#pre/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/fn#2", 1, $fg__input_y__OR__input_x);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_y+input_x#3", (($fg__input_y ? " input_y" : "") + ($fg__input_x ? " input_x" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_y: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && input.y,
		input_x: input.x,
		fn
	}, "__tests__/template.marko", 0, {
		input_y: ["input.y"],
		input_x: ["input.x"],
		fn: "1:8"
	}) || ($fg__input_y && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_y", input.y, !_server_guard($scope0_reason, 1)), $fg__input_y__OR__input_x && _patch_write($scope0_id, "PatchMarkedWrite:fn", fn, !_server_guard($scope0_reason, 0)));
}, 1);
