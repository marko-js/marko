// tags/x.marko
_shells({ c: "c," });
var x_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c0", (($fg__input_p ? " c" : "") + ($fg__input_q ? " d" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		c: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		d: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xc", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
});

// tags/y.marko
_shells({ d: "d," });
var y_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_p__OR__input_q = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1), $fg__input_q = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $return = input.p + input.q;
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "d0", (($fg__input_p ? " c" : "") + ($fg__input_q ? " d" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		c: _write_if($scope0_reason, 2) && $ui__input_p__OR__input_q && input.p,
		d: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_q && input.q
	}) || ($fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xc", input.p, !_server_guard($scope0_reason, 1)), $fg__input_q && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.q, !_server_guard($scope0_reason, 2)));
	return $return;
});

// tags/gate.marko
const $template = "<!><!><p> </p>";
const $walks = "b1bD l";
const $setup$1 = [[]];
_shells({ b: "b;b1bD ;<!><!><p> </p>" });
var gate_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on__OR__input_p = _unfilled_if($scope0_reason, 0), $uf__input_on = _updates_from($scope0_reason, 1), $fg__input_on = _filled_guard($scope0_reason, 1), $fg__input_p = _filled_guard($scope0_reason, 2), $cg__input_on = _client_guard($scope0_reason, 1), $fg__input_on__OR__input_p = _filled_guard($scope0_reason, 0), $uf__input_on__OR__input_p = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const flag = input.on && $global$1.flag;
	const $inputonXY_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on ? x_default : y_default, {
		p: input.p,
		q: "!"
	}, 1, 0, 0, 1, $scope0_reason, 0);
	_var($scope0_id, "b", $inputonXY_scope, "b0");
	_html(`<p>${_text_mark($scope0_id, "c", v + flag, 1, (2 | $uf__input_on__OR__input_p) << 1, 0)}</p>`);
	_fill_global_subscribe("b1", $scope0_id, $cg__input_on);
	(!$cg__input_on || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b2", (($fg__input_on ? " f" : "") + ($fg__input_p ? " h" : "")).slice(1), $scope0_reason, 0);
	_patch_render($scope0_id, "b3", ((_filled_guard((2 | $uf__input_on) << 1, 0) ? " j" : "") + ($fg__input_on__OR__input_p ? " k" : "")).slice(1), (2 | $uf__input_on__OR__input_p) << 1, 0);
	_scope($scope0_id, {
		f: ($ui__input_on__OR__input_p || _unfilled_if()) && input.on,
		h: _write_if($scope0_reason, 1) && $ui__input_on__OR__input_p && input.p,
		j: $ui__input_on__OR__input_p && flag,
		k: ($ui__input_on__OR__input_p || _unfilled_if()) && v
	}) || ($fg__input_on && ($ui__input_on__OR__input_p || _unfilled_if()) && _patch_write($scope0_id, "xf", input.on, !_server_guard($scope0_reason, 1)), $fg__input_p && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xh", input.p, !_server_guard($scope0_reason, 2)), _filled_guard((2 | $uf__input_on) << 1, 0) && $ui__input_on__OR__input_p && _patch_write($scope0_id, "xj", flag, !_server_guard((2 | $uf__input_on) << 1, 0)), $fg__input_on__OR__input_p && ($ui__input_on__OR__input_p || _unfilled_if()) && _patch_write($scope0_id, "xk", v, !_server_guard($scope0_reason, 0)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&`)($walks)};${((_w0) => `<button>more</button>${_w0}`)($template)}`] });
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
