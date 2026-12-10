// template.marko
const $template = "<pre></pre>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<pre></pre>" });
function $fn2() {
	return "b";
}
function $format2(v) {
	return "q" + v;
}
_resume("__tests__/template.marko_0/fn2", $fn2);
_resume("__tests__/template.marko_0/format2", $format2);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_k__OR__input_w__OR__input_on__OR__input_x = _filled_guard($scope0_reason, 2), $fg__input_k = _filled_guard($scope0_reason, 3), $fg__input_w = _filled_guard($scope0_reason, 4), $fg__input_on = _filled_guard($scope0_reason, 5), $fg__input_x = _filled_guard($scope0_reason, 6), $fg__input_k__OR__input_w = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_w && _patch_write($scope0_id, "PatchMarkedWrite:input_w", input.w, !_server_guard($scope0_reason, 4));
	$fg__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 6));
	const format = input.k > 0 ? _bind_resume((v) => "p" + v + input.w, "__tests__/template.marko_0/format", $scope0_id) : $format2;
	$fg__input_k__OR__input_w && _patch_write($scope0_id, "PatchMarkedWrite:format", format, !_server_guard($scope0_reason, 0));
	const fn = input.on ? _bind_resume(() => "a:" + format(input.x), "__tests__/template.marko_0/fn", $scope0_id) : $fn2;
	_html(`<pre></pre>${_el_mark($scope0_id, "#pre/0")}`);
	_script($scope0_id, "__tests__/template.marko_0_fn#10", 1, $fg__input_k__OR__input_w__OR__input_on__OR__input_x);
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "__tests__/template.marko_0_input_k#3_input_w#4/setup", (($fg__input_k ? " input_k" : "") + ($fg__input_w ? " input_w" : "")).slice(1), $scope0_reason, 0);
	_patch_render($scope0_id, "__tests__/template.marko_0_input_on#6_input_x#7_format#8/setup", (($fg__input_on ? " input_on" : "") + ($fg__input_x ? " input_x" : "") + ($fg__input_k__OR__input_w ? " format" : "")).slice(1), $scope0_reason, 2);
	_scope($scope0_id, {
		input_k: _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 0) && input.k,
		input_w: input.w,
		input_on: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && input.on,
		input_x: input.x,
		format,
		fn
	}, "__tests__/template.marko", 0, {
		input_k: ["input.k"],
		input_w: ["input.w"],
		input_on: ["input.on"],
		input_x: ["input.x"],
		format: "1:8",
		fn: "2:8"
	}) || ($fg__input_k && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_k", input.k, !_server_guard($scope0_reason, 3)), $fg__input_on && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 5)), $fg__input_k__OR__input_w__OR__input_on__OR__input_x && _patch_write($scope0_id, "PatchMarkedWrite:fn", fn, !_server_guard($scope0_reason, 2)));
}, 1);
