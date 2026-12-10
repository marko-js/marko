// template.marko
const $Pick_content__walks = "b%b b";
const $Pick_content__template = "<!><!><button>flip</button>";
_shells({
	a: "a;b%;<!><!><!>",
	a1: `a1 >a>a6!>a>a3;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($Pick_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($Pick_content__template)}`,
	a0: "a0 a7;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const on = true;
	const Pick = { content: _content("a2", ({ start }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		let flip = start;
		const one = "one";
		const two = "two";
		const pick = flip ? two : one;
		_if(() => {
			{
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", pick)}</b>`);
				_scope($scope3_id, { _: _scope_with_id($scope2_id) });
				return 0;
			}
		}, $scope2_id, "a", 1, 0, 1, 0, 0, ["a0"], 0, 0);
		_html(`<button>flip</button>${_el_mark($scope2_id, "b")}`);
		_script($scope2_id, "a3");
		_patch_write($scope2_id, "wg", one, 1);
		_patch_write($scope2_id, "wh", two, 1);
		!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wf", on);
		_filled_guard($scope2_reason, 0) && _patch_let($scope2_id, "a4", flip);
		_scope($scope2_id, {
			g: one,
			h: two,
			_: $wi__input_show && _scope_with_id($scope0_id)
		});
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0, 0, $scope0_id);
			Pick.content({ start: input.start });
			_patch_child_end($childScope, $scope0_id);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a5");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	$ui__input_show && _patch_write($scope0_id, "wf", on, 1);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "a5", "e");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.start,
		f: $ui__input_show && on
	}) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "xe", input.start, !_server_guard($scope0_reason, 2));
}, 1);
