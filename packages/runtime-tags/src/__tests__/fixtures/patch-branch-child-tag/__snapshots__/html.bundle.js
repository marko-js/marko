// tags/badge.marko
const $template = "<span class=badge><!><!></span>";
const $walks = "D%b%l";
const $setup = [[]];
_shells({ b: "b;D%b%;<span class=badge><!><!></span>" });
var badge_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span class=badge>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}${_text_mark($scope0_id, "b", input.note ? ` (${_to_text(input.note)})` : "", _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</span>`);
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a: "a !a4;D%b D ;<main><!><button> </button></main>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`],
	a3: "a3,<em>closed</em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2), $fg__input_note = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			badge_default({
				label: input.title,
				note: input.note
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<em>closed</em>");
			$wi__input_show && _scope($scope2_id, {});
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2", "a3"], $scope0_reason, 1);
	_html(`<button>${_text_mark($scope0_id, "c", count)}</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a4");
	$fg__input_title && $cg__input_show && _patch_render($scope0_id, "a0", "g");
	$fg__input_note && $cg__input_show && _patch_render($scope0_id, "a1", "h");
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, {
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.title,
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.note,
		i: count
	}) || ($fg__input_title && $ui__input_show && _patch_write($scope0_id, "xg", input.title, !_server_guard($scope0_reason, 2)), $fg__input_note && $ui__input_show && _patch_write($scope0_id, "xh", input.note, !_server_guard($scope0_reason, 3)));
}, 1);
