// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
_shells({
	a1: "a1",
	a: "a !a0;b%b%b ;<!><!><!><button>toggle</button>",
	a6: "a6;D%c%;<em><!> <!></em>",
	a9: `a9 >a> >b>;${/*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&b`)($Panel_content__walks, $Panel_content__walks)};${/*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!>`)($Panel_content__template, $Panel_content__template)}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $uf__input_label = _updates_from($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 3), $ui__input_other = _unfilled_if($scope0_reason, 5), $fg__input_label = _filled_guard($scope0_reason, 2), $fg__input_open = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let open = false;
	const Panel = { content: _content_resume("a1", ({ isOpen, label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__label = _write_guard($scope1_reason, 1), $ui__isOpen = _unfilled_if($scope1_reason, 0), $fg__label = _filled_guard($scope1_reason, 1);
		_if(() => {
			if (isOpen) {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "a", label, $wg__label, $scope1_reason, 1)} ${_text_mark($scope2_id, "b", input.label, $wg__input_label * 2, $scope0_reason, 2)}</em>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a2", $cg__input_label);
				_client_guard($scope1_reason, 1) && _patch_render($scope2_id, "a8");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_label && "a2", $wg__input_label || $wg__label);
				$wg__input_label || $wg__label || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["a6"], $scope1_reason, 0);
		$fg__label && _client_guard($scope1_reason, 0) && _patch_render($scope1_id, "a8", "e");
		_scope($scope1_id, {
			e: _write_if($scope1_reason, 0) && ($ui__isOpen || _unfilled_if($scope1_reason, 1)) && label,
			_: _scope_with_id($scope0_id)
		}) || $fg__label && $ui__isOpen && _patch_write($scope1_id, "xe", label, !_server_guard($scope1_reason, 1));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 4) << 1 | $uf__input_label << 3);
			const $childScope = _peek_scope_id($scope3_id, "a", 0, 0, $scope0_id);
			Panel.content({
				isOpen: input.open,
				label: input.label
			});
			_patch_child_end($childScope, $scope0_id);
			_set_scope_reason($uf__input_label << 3);
			const $childScope2 = _peek_scope_id($scope3_id, "b", 1, 0, $scope0_id);
			Panel.content({
				isOpen: true,
				label: input.label
			});
			_patch_child_end($childScope2, $scope0_id);
			$cg__input_label && _patch_render($scope3_id, "a10");
			_client_guard($scope0_reason, 4) && _patch_render($scope3_id, "a11");
			_scope($scope3_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope),
				b: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["a9"], $scope0_reason, 3);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : Tag, {
		isOpen: true,
		label: input.label + "!"
	}, 16);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	$ui__input_other && _patch_write($scope0_id, "wk", Panel, 1);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a10", "f");
	$fg__input_open && $cg__input_show && _patch_render($scope0_id, "a11", "h");
	_patch_render($scope0_id, "a4", 0, $scope0_reason, 5);
	_patch_render($scope0_id, "a5", (($fg__input_label ? " f" : "") + ($fg__input_other ? " m" : "")).slice(1));
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, {
		f: input.label,
		h: _write_if($scope0_reason, 3) && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.open,
		j: open,
		k: $ui__input_other && Panel,
		m: Tag,
		o: _write_if($scope0_reason, 2) && $input_label__closures
	}) || ($fg__input_label && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a7", "f"), $fg__input_open && $ui__input_show && _patch_write($scope0_id, "xh", input.open, !_server_guard($scope0_reason, 4)), $fg__input_other && _patch_write($scope0_id, "xm", Tag, !_server_guard($scope0_reason, 5)));
}, 1);
