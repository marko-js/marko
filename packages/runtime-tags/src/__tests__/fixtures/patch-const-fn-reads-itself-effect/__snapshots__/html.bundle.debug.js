// template.marko
const $template = "<pre></pre>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<pre></pre>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_step = _filled_guard($scope0_reason, 0), $sg__input_step = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_step && _patch_write($scope0_id, "PatchMarkedWrite:input_step", input.step, !$sg__input_step);
	const fn = _bind_resume((n) => n > 0 ? fn(n - 1) + input.step : 0, "__tests__/template.marko/fn/$fn#0", $scope0_id);
	_html(`<pre></pre>${_el_mark($scope0_id, "#pre/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/fn#1", 1, $fg__input_step);
	_scope($scope0_id, {
		input_step: input.step,
		fn
	}, "__tests__/template.marko", 0, {
		input_step: ["input.step"],
		fn: "1:8"
	}) || $fg__input_step && _patch_write($scope0_id, "PatchMarkedWrite:fn", fn, !$sg__input_step);
}, 1);
