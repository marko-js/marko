// tags/gate.marko
const $template = "<p> </p>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<p> </p>" });
var gate_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on__OR__input_p = _unfilled_if($scope0_reason, 0), $uf__input_on = _updates_from($scope0_reason, 1), $fg__input_p = _filled_guard($scope0_reason, 2), $uf__input_on__OR__input_p = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const flag = input.on && $global$1.flag;
	_html(`<p>${_text_mark($scope0_id, "a", input.p + flag, 1, (2 | $uf__input_on__OR__input_p) << 1, 0)}</p>`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 1));
	_filled_guard($scope0_reason, 1) && _unfilled_if((2 | $uf__input_on) << 1, 0) && _patch_write($scope0_id, "wd", input.on, 1);
	_patch_render($scope0_id, "b1", (($fg__input_p ? " f" : "") + (_filled_guard((2 | $uf__input_on) << 1, 0) ? " g" : "")).slice(1), (2 | $uf__input_on__OR__input_p) << 1, 0);
	_scope($scope0_id, {
		d: (_unfilled_if($scope0_reason, 1) || _unfilled_if()) && input.on,
		f: ($ui__input_on__OR__input_p || _unfilled_if()) && input.p,
		g: _write_if($scope0_reason, 2) && $ui__input_on__OR__input_p && flag
	}) || ($fg__input_p && ($ui__input_on__OR__input_p || _unfilled_if()) && _patch_write($scope0_id, "xf", input.p, !_server_guard($scope0_reason, 2)), _filled_guard((2 | $uf__input_on) << 1, 0) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xg", flag, !_server_guard((2 | $uf__input_on) << 1, 0)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&`)("D l")};${((_w0) => `<button>more</button>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let p = "k";
	_html(`<button>more</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(34);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	gate_default({
		on: true,
		p
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", p);
	_scope($scope0_id, {
		c: p,
		b: _existing_scope($childScope)
	});
}, 1);
