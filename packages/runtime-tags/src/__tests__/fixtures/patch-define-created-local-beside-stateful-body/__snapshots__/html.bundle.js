// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
_shells({
	a2: "a2",
	a: "a !a0; b%b%;<button>toggle</button><!><!><!>",
	a6: `a6 !a1;${/*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($Panel_content__walks, $Panel_content__walks)};${/*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button>inc</button>`)($Panel_content__template, $Panel_content__template)}`,
	a10: "a10;D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_other = _unfilled_if($scope0_reason, 5), $fg__input_label = _filled_guard($scope0_reason, 3), $fg__input_open = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_other = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	const Panel = { content: _content_resume("a2", ({ isOpen, label }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $ui__isOpen = _unfilled_if($scope2_reason, 0), $fg__label = _filled_guard($scope2_reason, 1);
		_if(() => {
			if (isOpen) {
				const $scope3_id = _scope_id();
				_html(`<em>${_text_mark($scope3_id, "a", label, _write_guard($scope2_reason, 1), $scope2_reason, 1)}</em>`);
				_client_guard($scope2_reason, 1) && _patch_render($scope3_id, "a11");
				_scope($scope3_id, { _: _write_if($scope2_reason, 1) && _scope_with_id($scope2_id) });
				return 0;
			}
		}, $scope2_id, "a", 1, _write_guard($scope2_reason, 0), 1, 0, 0, ["a10"], $scope2_reason, 0);
		$fg__label && _client_guard($scope2_reason, 0) && _patch_render($scope2_id, "a11", "e");
		_write_if($scope2_reason, 0) && _scope($scope2_id, { e: ($ui__isOpen || _unfilled_if($scope2_reason, 1)) && label }) || $fg__label && $ui__isOpen && _patch_write($scope2_id, "xe", label, !_server_guard($scope2_reason, 1));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const x = input.label + "?";
			let n = 1;
			_set_scope_reason(_updates_from($scope0_reason, 4) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			Panel.content({
				isOpen: input.open,
				label: x
			});
			_patch_child_end();
			_set_scope_reason(8);
			const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
			Panel.content({
				isOpen: true,
				label: n
			});
			_patch_child_end();
			_html(`<button>inc</button>${_el_mark($scope1_id, "c")}`);
			_script($scope1_id, "a1");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a8");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "a9");
			_patch_let($scope1_id, "a7", n);
			_scope($scope1_id, {
				e: n,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope),
				b: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a6"], $scope0_reason, 2);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "c", _client_renders($scope0_reason, 1) ? 0 : Tag, {
		isOpen: true,
		label: input.label + "!"
	}, 16);
	_script($scope0_id, "a0");
	$ui__input_other && _patch_write($scope0_id, "wk", Panel, 1);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a8", "g");
	$fg__input_open && $cg__input_show && _patch_render($scope0_id, "a9", "h");
	_patch_render($scope0_id, "a4", 0, $scope0_reason, 5);
	_patch_render($scope0_id, "a5", (($fg__input_label ? " g" : "") + ($fg__input_other ? " m" : "")).slice(1));
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, {
		g: input.label,
		h: _write_if($scope0_reason, 2) && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.open,
		j: open,
		k: $ui__input_other && Panel,
		m: Tag
	}) || ($fg__input_label && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 3)), $fg__input_open && $ui__input_show && _patch_write($scope0_id, "xh", input.open, !_server_guard($scope0_reason, 4)), $fg__input_other && _patch_write($scope0_id, "xm", Tag, !_server_guard($scope0_reason, 5)));
}, 1);
