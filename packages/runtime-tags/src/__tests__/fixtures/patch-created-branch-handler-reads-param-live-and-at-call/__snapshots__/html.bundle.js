// tags/child.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b3: "b3;D l ;<span> </span><button class=log>log</button>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 0), $fg__input_a2 = _filled_guard($scope0_reason, 3), $fg__input_b = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 3);
			_html(`<span>${_text_mark($scope1_id, "a", input.a + input.b, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span><button class=log>log</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "b0", 1, $fg__input_a);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "b1");
			_patch_render($scope1_id, "b2", (($fg__input_a ? " ^e" : "") + (_filled_guard($scope0_reason, 4) ? " ^f" : "")).slice(1), $scope0_reason, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["b3"], $scope0_reason, 2);
	$fg__input_a2 && $cg__input_show && _patch_render($scope0_id, "b1", "e");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "b4", "f");
	_scope($scope0_id, {
		e: input.a,
		f: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_a || _unfilled_if($scope0_reason, 1)) && input.b
	}) || ($fg__input_a2 && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 3)), $fg__input_b && $ui__input_show__OR__input_a && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c")};${((_w0, _w1) => `<button class=bump>bump</button>${_w0}${_w1}<!>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 2), $uf__input_b = _updates_from($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let a = "s";
	_html(`<button class=bump>bump</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | $uf__input_show << 5 | _updates_from($scope0_reason, 3) << 7 | $uf__input_b << 9);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	child_default({
		show: input.show,
		a: input.a,
		b: input.b
	});
	_patch_child_end();
	_set_scope_reason(158 | ($uf__input_show << 5 | $uf__input_b << 9));
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	child_default({
		show: input.show,
		a,
		b: input.b
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", a);
	_scope($scope0_id, {
		i: a,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
