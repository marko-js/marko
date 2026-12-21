// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
_shells({
	a1: "a1",
	a: "a !a0;b%b%b ;<!><!><!><button>toggle</button>",
	a5: `a5;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template)}`,
	a9: "a9;D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_rows = _unfilled_if($scope0_reason, 3), $ui__input_other = _unfilled_if($scope0_reason, 6), $fg__input_open = _filled_guard($scope0_reason, 4), $fg__input_label = _filled_guard($scope0_reason, 5), $cg__input_rows = _client_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	let open = false;
	const Panel = { content: _content_resume("a1", ({ isOpen, label }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $ui__isOpen = _unfilled_if($scope2_reason, 0), $fg__label = _filled_guard($scope2_reason, 1);
		_if(() => {
			if (isOpen) {
				const $scope3_id = _scope_id();
				_html(`<em>${_text_mark($scope3_id, "a", label, _write_guard($scope2_reason, 1), $scope2_reason, 1)}</em>`);
				_client_guard($scope2_reason, 1) && _patch_render($scope3_id, "a10");
				_scope($scope3_id, { _: _write_if($scope2_reason, 1) && _scope_with_id($scope2_id) });
				return 0;
			}
		}, $scope2_id, "a", 1, _write_guard($scope2_reason, 0), 1, 0, 0, ["a9"], $scope2_reason, 0);
		$fg__label && _client_guard($scope2_reason, 0) && _patch_render($scope2_id, "a10", "e");
		_write_if($scope2_reason, 0) && _scope($scope2_id, { e: ($ui__isOpen || _unfilled_if($scope2_reason, 1)) && label }) || $fg__label && $ui__isOpen && _patch_write($scope2_id, "xe", label, !_server_guard($scope2_reason, 1));
	}, $scope0_id) };
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 3);
		$fg__input_rows && _unfilled_if($scope0_reason, 5) && _patch_write($scope1_id, "xc", row, !_server_guard($scope0_reason, 3));
		_set_scope_reason(_updates_from($scope0_reason, 4) << 1 | _updates_from($scope0_reason, 0) << 3);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		Panel.content({
			isOpen: input.open,
			label: input.label + row
		});
		_patch_child_end();
		_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "a6");
		_patch_render($scope1_id, "a8", ((_filled_guard($scope0_reason, 5) ? " ^h" : "") + ($fg__input_rows ? " c" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			c: _write_if($scope0_reason, 5) && _unfilled_if($scope0_reason, 0) && row,
			_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a5", $scope0_reason, 3);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 1) ? 0 : Tag, {
		isOpen: true,
		label: input.label + "!"
	}, 8);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	$ui__input_other && _patch_write($scope0_id, "wk", Panel, 1);
	$fg__input_open && $cg__input_rows && _patch_render($scope0_id, "a6", "g");
	$fg__input_label && $cg__input_rows && _patch_render($scope0_id, "a7", "h");
	_patch_render($scope0_id, "a3", 0, $scope0_reason, 6);
	_patch_render($scope0_id, "a4", (($fg__input_label ? " h" : "") + ($fg__input_other ? " m" : "")).slice(1));
	_patch_let($scope0_id, "a2", open);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 3) && ($ui__input_rows || _unfilled_if($scope0_reason, 4)) && input.open,
		h: input.label,
		j: open,
		k: $ui__input_other && Panel,
		m: Tag
	}) || ($fg__input_open && $ui__input_rows && _patch_write($scope0_id, "xg", input.open, !_server_guard($scope0_reason, 4)), $fg__input_label && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 5)), $fg__input_other && _patch_write($scope0_id, "xm", Tag, !_server_guard($scope0_reason, 6)));
}, 1);
