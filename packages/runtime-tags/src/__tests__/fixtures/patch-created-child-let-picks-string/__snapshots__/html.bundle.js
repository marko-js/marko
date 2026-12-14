// tags/pick-box.marko
const $template = "<!><!><button>flip</button>";
const $walks = "b%b b";
const $setup = [["b3"], ["b1"]];
_shells({
	b: "b b3!b1;b%b ;<!><!><button>flip</button>",
	b0: "b0 b4;D ;<b> </b>"
});
var pick_box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let flip = input.start;
	const one = "one";
	const two = "two";
	const pick = flip ? two : one;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "a", pick)}</b>`);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, 0, 1, 0, 0, ["b0"], 0, 0);
	_html(`<button>flip</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b1");
	_patch_write($scope0_id, "wh", one, 1);
	_patch_write($scope0_id, "wi", two, 1);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b2", flip);
	_scope($scope0_id, {
		h: one,
		i: two
	});
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_start = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			pick_box_default({ start: input.start });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	$fg__input_start && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.start }) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "xe", input.start, !_server_guard($scope0_reason, 1));
}, 1);
