// tags/child.marko
const $template = "<p> </p><!><button class=t>t</button>";
const $walks = "D l%b b";
const $setup$1 = [[], ["b2"]];
_shells({ b: "b !b2;D l%b ;<p> </p><!><button class=t>t</button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2), $cg__input_a = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<p>${_text_mark($scope0_id, "a", input.a + input.b, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<div></div>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "b0", 1, _filled_guard($scope0_reason, 1));
			$cg__input_a && _patch_render($scope1_id, "b1");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b2");
	$fg__input_a && _patch_render($scope0_id, "b1", "f");
	(!$cg__input_a || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b3", (($fg__input_a ? " f" : "") + ($fg__input_b ? " g" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "b4", open);
	_scope($scope0_id, {
		f: input.a,
		g: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && input.b,
		i: open
	}) || ($fg__input_a && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `/${_w0}&/${_w1}& b`)($walks, $walks)};${((_w0, _w1) => `${_w0}${_w1}<button class=n>+</button>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = "k";
	_set_scope_reason(38 | $uf__input_a << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		a: input.a,
		b: n
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | $uf__input_a << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	child_default({
		a: input.a,
		b: input.b
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_scope($scope0_id, {
		h: n,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
}, 1);
