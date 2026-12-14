// tags/alias-box.marko
const $template = "<!><!><button>flip</button>";
const $walks = "b%b b";
const $setup = [[], ["b1"]];
_shells({
	b: "b !b1;b%b ;<!><!><button>flip</button>",
	b0: "b0 b3;D ;<b> </b>"
});
var alias_box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_a = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let obj = input.o;
	const m = obj.v ? obj.k : "x";
	const out = m + input.a;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "a", out)}</b>`);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, 0, 1, 0, 0, ["b0"], 0, 0);
	_html(`<button>flip</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b1");
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "wk", m, 1);
	_patch_render($scope0_id, "b2", $fg__input_a && "f");
	_scope($scope0_id, {
		f: input.a,
		k: _write_if($scope0_reason, 1) && m
	}) || $fg__input_a && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 1));
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_o = _filled_guard($scope0_reason, 2), $fg__input_a = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			alias_box_default({
				o: input.o,
				a: input.a
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "a0", "e");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "a1", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.o,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.a
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 2)), $fg__input_a && $ui__input_show && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 3)));
}, 1);
