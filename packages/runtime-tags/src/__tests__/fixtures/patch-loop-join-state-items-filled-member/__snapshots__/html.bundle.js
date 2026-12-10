// tags/child.marko
const $template = "<!><!><!><button class=t>t</button>";
const $walks = "b%b%b b";
const $setup$1 = [[], ["b4"]];
_shells({
	b: "b !b4;b%b%b ;<!><!><!><button class=t>t</button>",
	b1: "b1;D ;<p> </p>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_a = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1);
		$fg__input_items && _unfilled_if($scope0_reason, 2) && _patch_write($scope1_id, "xc", item, !_server_guard($scope0_reason, 1));
		_html(`<p>${_text_mark($scope1_id, "a", input.a + item, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_patch_render($scope1_id, "b0", ((_filled_guard($scope0_reason, 2) ? " ^g" : "") + ($fg__input_items ? " c" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			c: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && item,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b1", $scope0_reason, 1);
	_if(() => {
		{
			const $scope2_id = _scope_id();
			_html(`<div></div>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "b2", 1, _filled_guard($scope0_reason, 2));
			_client_guard($scope0_reason, 2) && _patch_render($scope2_id, "b3");
			_scope($scope2_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b4");
	$fg__input_a && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "b5", "g");
	$fg__input_a && _patch_render($scope0_id, "b3", "g");
	_patch_let($scope0_id, "b6", open);
	_scope($scope0_id, {
		g: input.a,
		h: open
	}) || $fg__input_a && _patch_write($scope0_id, "xg", input.a, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($walks, $walks)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=l>l</button>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let list = ["p", "q"];
	_set_scope_reason(14 | $uf__input_a << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		a: input.a,
		items: list
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | $uf__input_a << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	child_default({
		a: input.a,
		items: input.items
	});
	_patch_child_end();
	_html(`<button class=l>l</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", list);
	_scope($scope0_id, {
		h: list,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
}, 1);
