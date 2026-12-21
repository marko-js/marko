// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
_shells({
	a1: "a1",
	a: "a !a0;b%b%b ;<!><!><!><button>toggle</button>",
	a7: `a7 >a>;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template)}`,
	a9: "a9;D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_other = _unfilled_if($scope0_reason, 4), $fg__input_open = _filled_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 4), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let open = false;
	const Panel = { content: _content_resume("a1", ({ isOpen }) => {
		const $scope1_id = _scope_id(), $ui__input_label = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 1);
		const $scope1_reason = _scope_reason(), $ui__isOpen = _unfilled_if($scope1_reason, 0), $wg__isOpen = _write_guard($scope1_reason, 0);
		const label = input.label + "?";
		_if(() => {
			if (isOpen) {
				const $scope3_id = _scope_id();
				_html(`<em>${_text_mark($scope3_id, "a", label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
				$cg__input_label && _patch_render($scope3_id, "a10");
				_scope($scope3_id, { _: $wi__input_label && _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__isOpen, 1, 0, 0, ["a9"], $scope1_reason, 0);
		$fg__input_label && _client_guard($scope1_reason, 0) && _patch_render($scope1_id, "a10", "e");
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2", $cg__input_label);
		_subscribe($ui__input_label && $input_label__closures, _scope($scope1_id, {
			e: _write_if($scope1_reason, 0) && ($ui__isOpen || $ui__input_label) && label,
			_: _scope_with_id($scope0_id)
		}), $cg__input_label && "a2", $wg__isOpen) || $fg__input_label && $ui__isOpen && _patch_write($scope1_id, "xe", label, !$sg__input_label);
		$wg__isOpen || _resume_branch($scope1_id);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
			const $childScope = _peek_scope_id($scope2_id, "a", 0, 0, $scope0_id);
			Panel.content({ isOpen: input.open });
			_patch_child_end($childScope, $scope0_id);
			_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "a8");
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a7"], $scope0_reason, 2);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 4) ? 0 : Tag, { isOpen: true }, 8);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	$ui__input_other && _patch_write($scope0_id, "wk", Panel, 1);
	$fg__input_open && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a8", "h");
	_patch_render($scope0_id, "a4", 0, $scope0_reason, 4);
	_patch_render($scope0_id, "a5", $fg__input_other && "m");
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, {
		f: input.label,
		h: _write_if($scope0_reason, 2) && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.open,
		j: open,
		k: $ui__input_other && Panel,
		m: Tag,
		o: $wi__input_label && $input_label__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "a6", "f"), $fg__input_open && $ui__input_show && _patch_write($scope0_id, "xh", input.open, !_server_guard($scope0_reason, 3)), $fg__input_other && _patch_write($scope0_id, "xm", Tag, !_server_guard($scope0_reason, 4)));
}, 1);
