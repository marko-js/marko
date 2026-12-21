// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
_shells({
	a1: "a1",
	a: "a !a0;b%b%b ;<!><!><!><button>toggle</button>",
	a6: `a6;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template)}`,
	a10: "a10 !a2; D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_other = _unfilled_if($scope0_reason, 5), $fg__input_open = _filled_guard($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_other = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	let open = false;
	const Panel = { content: _content_resume("a1", ({ isOpen, hidden, ...rest }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $ui__isOpen__OR__hidden = _unfilled_if($scope2_reason, 0), $fg__rest = _filled_guard($scope2_reason, 3), $fg__isOpen = _filled_guard($scope2_reason, 1), $fg__hidden = _filled_guard($scope2_reason, 2);
		_if(() => {
			if (isOpen && !hidden) {
				const $scope3_id = _scope_id();
				_html(`<em${_attrs(rest, "a", $scope3_id, "em", 0, $scope2_reason, 3)}>${_text_mark($scope3_id, "b", Object.keys(rest).join(), _write_guard($scope2_reason, 3), $scope2_reason, 3)}</em>${_el_mark($scope3_id, "a")}`);
				_script($scope3_id, "a2");
				_client_guard($scope2_reason, 3) && _patch_render($scope3_id, "a11");
				_scope($scope3_id, { _: _write_if($scope2_reason, 3) && _scope_with_id($scope2_id) });
				return 0;
			}
		}, $scope2_id, "a", 1, _write_guard($scope2_reason, 0), 1, 0, 0, ["a10"], $scope2_reason, 0);
		$fg__rest && _client_guard($scope2_reason, 0) && _patch_render($scope2_id, "a11", "g");
		(!_client_guard($scope2_reason, 1) || !_client_guard($scope2_reason, 2)) && _patch_render($scope2_id, "a9", (($fg__isOpen ? " d" : "") + ($fg__hidden ? " e" : "")).slice(1), $scope2_reason, 0);
		_write_if($scope2_reason, 0) && _scope($scope2_id, {
			d: _write_if($scope2_reason, 2) && $ui__isOpen__OR__hidden && isOpen,
			e: _write_if($scope2_reason, 1) && $ui__isOpen__OR__hidden && hidden,
			g: ($ui__isOpen__OR__hidden || _unfilled_if($scope2_reason, 3)) && rest
		}) || ($fg__isOpen && _unfilled_if($scope2_reason, 2) && _patch_write($scope2_id, "xd", isOpen, !_server_guard($scope2_reason, 1)), $fg__hidden && _unfilled_if($scope2_reason, 1) && _patch_write($scope2_id, "xe", hidden, !_server_guard($scope2_reason, 2)), $fg__rest && $ui__isOpen__OR__hidden && _patch_write($scope2_id, "xg", rest, !_server_guard($scope2_reason, 3)));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 3) << 3 | $uf__input_label << 5 | $uf__input_label << 7);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			Panel.content({
				isOpen: input.open,
				title: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a7");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "a8");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a6"], $scope0_reason, 2);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 1) ? 0 : Tag, {
		isOpen: true,
		title: input.label + "!"
	}, 8);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	$ui__input_other && _patch_write($scope0_id, "wk", Panel, 1);
	$fg__input_open && $cg__input_show && _patch_render($scope0_id, "a7", "g");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a8", "h");
	_patch_render($scope0_id, "a4", 0, $scope0_reason, 5);
	_patch_render($scope0_id, "a5", (($fg__input_label ? " h" : "") + ($fg__input_other ? " m" : "")).slice(1));
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.open,
		h: input.label,
		j: open,
		k: $ui__input_other && Panel,
		m: Tag
	}) || ($fg__input_open && $ui__input_show && _patch_write($scope0_id, "xg", input.open, !_server_guard($scope0_reason, 3)), $fg__input_label && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 4)), $fg__input_other && _patch_write($scope0_id, "xm", Tag, !_server_guard($scope0_reason, 5)));
}, 1);
