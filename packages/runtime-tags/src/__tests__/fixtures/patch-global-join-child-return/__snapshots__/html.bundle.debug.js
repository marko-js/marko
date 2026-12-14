// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/tags/child.marko": "^__tests__/tags/child.marko," });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_v__OR__input_w = _unfilled_if($scope0_reason, 0), $fg__input_v = _filled_guard($scope0_reason, 1), $fg__input_w = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.v + input.w + "!";
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/child.marko_0_input_v#2_input_w#3/setup", (($fg__input_v ? " input_v" : "") + ($fg__input_w ? " input_w" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_v: _write_if($scope0_reason, 2) && $ui__input_v__OR__input_w && input.v,
		input_w: _write_if($scope0_reason, 1) && $ui__input_v__OR__input_w && input.w
	}, "__tests__/tags/child.marko", 0, {
		input_v: ["input.v"],
		input_w: ["input.w"]
	}) || ($fg__input_v && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !_server_guard($scope0_reason, 1)), $fg__input_w && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_w", input.w, !_server_guard($scope0_reason, 2)));
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>t</button>${_w0}<p> </p>`)("");
const $walks = /*@__PURE__*/ ((_w0) => ` 0${_w0}&bD l`)("");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` 0${_w0}&bD l`)("")};${((_w0) => `<button>t</button>${_w0}<p> </p>`)("")}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let n = 0;
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0, 1);
	let x = child_default({
		v: input.label,
		w: n
	});
	_var($scope0_id, "#scopeOffset/2", $childScope, "__tests__/template.marko_0_x#8/var");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/3", x + $global$1.brand)}</p>`);
	_script($scope0_id, "__tests__/template.marko_0_x#8_$global_brand#9");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#7/fill", n);
	_scope($scope0_id, {
		n,
		x,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		x: "3:8"
	});
}, 1);
