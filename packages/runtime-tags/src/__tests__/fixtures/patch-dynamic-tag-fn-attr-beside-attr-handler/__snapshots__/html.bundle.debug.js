// tags/child.marko
const $template$1 = "<p> </p><button class=hold>hold</button><button class=cmp> </button>";
const $walks$1 = "D l b D l";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0;D l b D ;<p> </p><button class=hold>hold</button><button class=cmp> </button>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let held = null;
	let shown = "-";
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.y, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><button class=hold>hold</button>${_el_mark($scope0_id, "#button/1")}<button class=cmp>${_text_mark($scope0_id, "#text/3", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/child.marko/fill/held#1", held);
	_scope($scope0_id, {
		input_fn: input.fn,
		held
	}, "__tests__/tags/child.marko", 0, {
		input_fn: ["input.fn"],
		held: "2:6"
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_fn", input.fn, !_server_guard($scope0_reason, 1));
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
