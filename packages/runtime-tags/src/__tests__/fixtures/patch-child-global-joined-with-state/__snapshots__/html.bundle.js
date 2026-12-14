// tags/detail.marko
const $template = "<p> </p>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<p> </p>" });
var detail_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_active__OR__input_name = _unfilled_if($scope0_reason, 0), $fg__input_active = _filled_guard($scope0_reason, 1), $fg__input_name = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", input.active ? input.name + "!" : input.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b0", (($fg__input_active ? " d" : "") + ($fg__input_name ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_active__OR__input_name && input.active,
		e: _write_if($scope0_reason, 1) && $ui__input_active__OR__input_name && input.name
	}) || ($fg__input_active && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.active, !_server_guard($scope0_reason, 1)), $fg__input_name && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.name, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	["a1"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&`)("D l")};${((_w0) => `<button>toggle</button>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let active = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(78);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	detail_default({
		name: $global$1.user,
		active
	});
	_patch_child_end();
	_fill_global_subscribe("a0", $scope0_id);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", active);
	_scope($scope0_id, {
		c: active,
		b: _existing_scope($childScope)
	});
}, 1);
