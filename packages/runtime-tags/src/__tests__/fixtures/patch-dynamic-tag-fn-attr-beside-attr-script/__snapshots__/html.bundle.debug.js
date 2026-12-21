// tags/child.marko
const $template$1 = "<p> </p><pre></pre>";
const $walks$1 = "D l b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko;D l ;<p> </p><pre></pre>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.y, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><pre></pre>${_el_mark($scope0_id, "#pre/1")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect/input_fn#0", 1, $fg__input_fn);
	_scope($scope0_id, { input_fn: input.fn }, "__tests__/tags/child.marko", 0, { input_fn: ["input.fn"] }) || $fg__input_fn && _patch_write($scope0_id, "PatchMarkedWrite:input_fn", input.fn, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show__OR__input_x__OR__input_y = _unfilled_if($scope0_reason, 2), $fg__input_show = _filled_guard($scope0_reason, 3), $fg__input_x = _filled_guard($scope0_reason, 4), $fg__input_y = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	$fg__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 4));
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.show ? child_default : null, {
		fn: _bind_resume(function() {
			return "f:" + input.x;
		}, "__tests__/template.marko/fn/$fn#0", $scope0_id),
		y: input.y
	}, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_show+input_x+input_y#1", (($fg__input_show ? " input_show" : "") + ($fg__input_x ? " input_x" : "") + ($fg__input_y ? " input_y" : "")).slice(1), $scope0_reason, 2);
	_scope($scope0_id, {
		input_show: _write_if($scope0_reason, 1) && $ui__input_show__OR__input_x__OR__input_y && input.show,
		input_x: input.x,
		input_y: _write_if($scope0_reason, 0) && $ui__input_show__OR__input_x__OR__input_y && input.y
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		input_x: ["input.x"],
		input_y: ["input.y"]
	}) || ($fg__input_show && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 3)), $fg__input_y && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_y", input.y, !_server_guard($scope0_reason, 5)));
}, 1);
