// tags/detail.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/detail.marko": "__tests__/tags/detail.marko;D ;<p> </p>" });
var detail_default = _template("__tests__/tags/detail.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_active__OR__input_name = _unfilled_if($scope0_reason, 0), $fg__input_active = _filled_guard($scope0_reason, 1), $fg__input_name = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.active ? input.name + "!" : input.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/detail.marko/setup/input_active+input_name#0", (($fg__input_active ? " input_active" : "") + ($fg__input_name ? " input_name" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_active: _write_if($scope0_reason, 2) && $ui__input_active__OR__input_name && input.active,
		input_name: _write_if($scope0_reason, 1) && $ui__input_active__OR__input_name && input.name
	}, "__tests__/tags/detail.marko", 0, {
		input_active: ["input.active"],
		input_name: ["input.name"]
	}) || ($fg__input_active && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_active", input.active, !_server_guard($scope0_reason, 1)), $fg__input_name && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_name", input.name, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)("D l")};${((_w0) => `<button>toggle</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let active = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(78);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	detail_default({
		name: $global$1.user,
		active
	});
	_patch_child_end();
	_fill_global_subscribe("__tests__/template.marko/global/$global_user#1", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/active#2", active);
	_scope($scope0_id, {
		active,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { active: "1:6" });
}, 1);
