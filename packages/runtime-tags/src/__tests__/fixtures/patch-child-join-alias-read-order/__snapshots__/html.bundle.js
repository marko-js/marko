// tags/child.marko
const $template = "<em> </em><p> </p><!><button class=t>t</button>";
const $walks = "D lD l%b b";
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1;D lD l%b ;<em> </em><p> </p><!><button class=t>t</button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a = _write_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<em>${_text_mark($scope0_id, "a", input.a, $wg__input_a, $scope0_reason, 1)}</em><p>${_text_mark($scope0_id, "b", input.a + input.b, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "a", input.a, $wg__input_a)}</i>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b0");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "c", 1, 1, 0, 0, 1);
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "b1");
	$fg__input_a && _patch_render($scope0_id, "b0", "g");
	_patch_render($scope0_id, "b2", (($fg__input_b ? " h" : "") + ($fg__input_a ? " g" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "b3", open);
	_scope($scope0_id, {
		g: input.a,
		h: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && input.b,
		i: open
	}) || ($fg__input_a && _patch_write($scope0_id, "xg", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xh", input.b, !_server_guard($scope0_reason, 2)));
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
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		a: input.x,
		b: "n0"
	});
	_patch_child_end();
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	child_default({
		a: "m0",
		b: input.y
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
