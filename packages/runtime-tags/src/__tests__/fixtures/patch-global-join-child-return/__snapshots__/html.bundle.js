// tags/child.marko
const $setup$1 = [[]];
_shells({ b: "b," });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_v__OR__input_w = _unfilled_if($scope0_reason, 0), $fg__input_v = _filled_guard($scope0_reason, 1), $fg__input_w = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.v + input.w + "!";
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b0", (($fg__input_v ? " c" : "") + ($fg__input_w ? " d" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		c: _write_if($scope0_reason, 2) && $ui__input_v__OR__input_w && input.v,
		d: _write_if($scope0_reason, 1) && $ui__input_v__OR__input_w && input.w
	}) || ($fg__input_v && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xc", input.v, !_server_guard($scope0_reason, 1)), $fg__input_w && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.w, !_server_guard($scope0_reason, 2)));
	return $return;
});

// template.marko
const $setup = [
	[],
	["a2"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` 0${_w0}&bD l`)("")};${((_w0) => `<button>t</button>${_w0}<p> </p>`)("")}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let n = 0;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "b", 0, 1);
	let x = child_default({
		v: input.label,
		w: n
	});
	_var($scope0_id, "c", $childScope, "a0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "d", x + $global$1.brand)}</p>`);
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", n);
	_scope($scope0_id, {
		h: n,
		i: x,
		b: _existing_scope($childScope)
	});
}, 1);
