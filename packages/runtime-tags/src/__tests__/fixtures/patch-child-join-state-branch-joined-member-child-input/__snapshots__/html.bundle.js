// tags/cell.marko
const $template$1 = "<em> </em>";
const $setup$2 = [[]];
_shells({ b: "b;D ;<em> </em>" });
var cell_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "a", input.v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_scope($scope0_id, {});
});

// tags/child.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&`)("D l");
const $setup$1 = [
	[],
	[],
	["b>", $setup$2]
];
_shells({
	c: [$setup$1, `;${((_w0) => `b%b/${_w0}&`)("D l")};${((_w0) => `<!><!>${_w0}`)($template$1)}`],
	c1: "c1;D ;<p> </p>"
});
var child_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a__OR__input_d = _unfilled_if($scope0_reason, 0), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 2), $ui__input_d__OR__input_show__OR__input_b = _unfilled_if($scope0_reason, 3), $ui__input_a__OR__input_show = _unfilled_if($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 4), $fg__input_b = _filled_guard($scope0_reason, 7), $cg__input_show = _client_guard($scope0_reason, 6), $fg__input_d = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	const c = input.a + "-" + input.d;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", input.a + input.b, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p>`);
			_patch_render($scope1_id, "c0", ((_filled_guard($scope0_reason, 4) ? " ^e" : "") + (_filled_guard($scope0_reason, 7) ? " ^i" : "")).slice(1), $scope0_reason, 2);
			_scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 6), 1, 0, 0, ["c1"], $scope0_reason, 6);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	cell_default({ v: c });
	_patch_child_end();
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "c2", "e");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "c3", "i");
	(!_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5)) && _patch_render($scope0_id, "c4", (($fg__input_a ? " e" : "") + ($fg__input_d ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 3) && ($ui__input_d__OR__input_show__OR__input_b || $ui__input_a__OR__input_d || $ui__input_a__OR__input_b) && input.a,
		f: _write_if($scope0_reason, 4) && $ui__input_a__OR__input_d && input.d,
		i: _write_if($scope0_reason, 1) && ($ui__input_a__OR__input_show || $ui__input_a__OR__input_b) && input.b,
		b: _existing_scope($childScope)
	}) || ($fg__input_a && $ui__input_d__OR__input_show__OR__input_b && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 4)), $fg__input_d && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "xf", input.d, !_server_guard($scope0_reason, 5)), $fg__input_b && $ui__input_a__OR__input_show && _patch_write($scope0_id, "xi", input.b, !_server_guard($scope0_reason, 7)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b b`)($walks, $walks)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button><button class=s>s</button>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a__OR__input_b = _updates_from($scope0_reason, 0), $uf__input_a = _updates_from($scope0_reason, 3), $uf__input_b = _updates_from($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let n = "k";
	let s = true;
	_set_scope_reason(43262 | $uf__input_a << 9);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		a: input.a,
		b: n,
		d: n,
		show: s
	});
	_patch_child_end();
	_set_scope_reason($uf__input_a__OR__input_b << 1 | _updates_from($scope0_reason, 1) << 3 | $uf__input_a__OR__input_b << 5 | _updates_from($scope0_reason, 2) << 7 | $uf__input_a << 9 | $uf__input_b << 11 | _updates_from($scope0_reason, 5) << 13 | $uf__input_b << 15);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	child_default({
		a: input.a,
		b: input.b,
		d: input.b,
		show: input.show
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "c")}<button class=s>s</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_patch_let($scope0_id, "a2", s);
	_scope($scope0_id, {
		j: n,
		k: s,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
}, 1);
