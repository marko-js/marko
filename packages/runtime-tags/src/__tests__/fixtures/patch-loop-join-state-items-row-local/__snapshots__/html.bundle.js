// tags/child.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b2: "b2;D ;<p> </p>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 2), $sg__input_b = _server_guard($scope0_reason, 3), $ui__input_items__OR__input_b = _unfilled_if($scope0_reason, 0), $fg__input_b2 = _filled_guard($scope0_reason, 3), $fg__input_a = _filled_guard($scope0_reason, 4), $cg__input_items = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_b = _filled_guard($scope0_reason, 3);
		const d = input.b + "!";
		$fg__input_b && _unfilled_if($scope0_reason, 4) && _patch_write($scope1_id, "xb", d, !$sg__input_b);
		_html(`<p>${_text_mark($scope1_id, "a", input.a + d, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
		_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "b0");
		_patch_render($scope1_id, "b1", ((_filled_guard($scope0_reason, 4) ? " ^f" : "") + ($fg__input_b ? " b" : "")).slice(1), $scope0_reason, 1);
		_scope($scope1_id, {
			b: _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 1) && d,
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b2", $scope0_reason, 2);
	$fg__input_b2 && $cg__input_items && _patch_render($scope0_id, "b0", "e");
	$fg__input_a && $cg__input_items && _patch_render($scope0_id, "b3", "f");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && ($ui__input_items || _unfilled_if($scope0_reason, 3)) && input.b,
		f: _write_if($scope0_reason, 0) && ($ui__input_items__OR__input_b || _unfilled_if($scope0_reason, 1)) && input.a
	}) || ($fg__input_b2 && $ui__input_items && _patch_write($scope0_id, "xe", input.b, !$sg__input_b), $fg__input_a && $ui__input_items__OR__input_b && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}& b b`)("b%c")};${((_w0) => `<!>${_w0}<button class=n>+</button><button class=l>l</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = "k";
	let list = ["p", "q"];
	_set_scope_reason(574 | _updates_from($scope0_reason, 0) << 7);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		a: n,
		b: input.b,
		items: list
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "b")}<button class=l>l</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_patch_let($scope0_id, "a2", list);
	_scope($scope0_id, {
		g: n,
		h: list,
		a: _existing_scope($childScope)
	});
}, 1);
