// tags/child.marko
const $template = "<em> </em><!><!>";
const $walks = "D l%c";
const $setup$1 = [[]];
_shells({
	b: "b;D l%;<em> </em><!><!>",
	b1: "b1;D ;<p> </p>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 1), $ui__input_show__OR__input_b = _unfilled_if($scope0_reason, 2), $ui__input_a__OR__input_show = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 3), $fg__input_b = _filled_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "a", input.a, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</em>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", input.a + input.b, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
			_patch_render($scope1_id, "b0", ((_filled_guard($scope0_reason, 5) ? " ^g" : "") + (_filled_guard($scope0_reason, 3) ? " ^e" : "")).slice(1), $scope0_reason, 1);
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["b1"], $scope0_reason, 4);
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "b2", "e");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "b3", "g");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && ($ui__input_show__OR__input_b || $ui__input_a__OR__input_b) && input.a,
		g: _write_if($scope0_reason, 0) && ($ui__input_a__OR__input_show || $ui__input_a__OR__input_b) && input.b
	}) || ($fg__input_a && $ui__input_show__OR__input_b && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 3)), $fg__input_b && $ui__input_a__OR__input_show && _patch_write($scope0_id, "xg", input.b, !_server_guard($scope0_reason, 5)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `/${_w0}&/${_w1}& b b`)($walks, $walks)};${((_w0, _w1) => `${_w0}${_w1}<button class=n>+</button><button class=s>s</button>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = "k";
	let s = true;
	_set_scope_reason(2622 | $uf__input_a << 7);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		a: input.a,
		b: n,
		show: s
	});
	_patch_child_end();
	_set_scope_reason(614 | (_updates_from($scope0_reason, 0) << 3 | $uf__input_a << 7 | _updates_from($scope0_reason, 2) << 11));
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	child_default({
		a: input.a,
		b: input.b,
		show: s
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "c")}<button class=s>s</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_patch_let($scope0_id, "a2", s);
	_scope($scope0_id, {
		i: n,
		j: s,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
}, 1);
