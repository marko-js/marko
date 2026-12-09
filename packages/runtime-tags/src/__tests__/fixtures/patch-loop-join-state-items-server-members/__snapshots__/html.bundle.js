// tags/child.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b1: "b1;D ;<p> </p>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 2), $ui__input_items__OR__input_b = _unfilled_if($scope0_reason, 1), $ui__input_items__OR__input_a = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 4), $fg__input_b = _filled_guard($scope0_reason, 5), $cg__input_items = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.a + input.b, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p>`);
		_patch_render($scope1_id, "b0", ((_filled_guard($scope0_reason, 4) ? " ^e" : "") + (_filled_guard($scope0_reason, 5) ? " ^f" : "")).slice(1), $scope0_reason, 2);
		_scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b1", $scope0_reason, 3);
	$fg__input_a && $cg__input_items && _patch_render($scope0_id, "b2", "e");
	$fg__input_b && $cg__input_items && _patch_render($scope0_id, "b3", "f");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_items__OR__input_b || $ui__input_a__OR__input_b) && input.a,
		f: _write_if($scope0_reason, 0) && ($ui__input_items__OR__input_a || $ui__input_a__OR__input_b) && input.b
	}) || ($fg__input_a && $ui__input_items__OR__input_b && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 4)), $fg__input_b && $ui__input_items__OR__input_a && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 5)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}& b`)("b%c")};${((_w0) => `<!>${_w0}<button class=l>l</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let list = ["p", "q"];
	_set_scope_reason(158 | (_updates_from($scope0_reason, 0) << 5 | _updates_from($scope0_reason, 1) << 9 | _updates_from($scope0_reason, 2) << 11));
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		a: input.a,
		b: input.b,
		items: list
	});
	_patch_child_end();
	_html(`<button class=l>l</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", list);
	_scope($scope0_id, {
		g: list,
		a: _existing_scope($childScope)
	});
}, 1);
