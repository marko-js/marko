// template.marko
const $Outer_content__walks = "b%c";
const $Outer_content__template = "<!><!><!>";
const $Inner_content__walks = "b%c";
const $Inner_content__template = "<!><!><!>";
_shells({
	a1: "a1",
	a: `a !a0;${((_w0) => `b/${_w0}&%b b`)($Outer_content__walks)};${((_w0) => `<!>${_w0}<!><button>toggle</button>`)($Outer_content__template)}`,
	a6: `a6;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Inner_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Inner_content__template)}`,
	a9: "a9;D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_other = _unfilled_if($scope0_reason, 5), $fg__input_label = _filled_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	let open = false;
	const Inner = { content: _content_resume("a1", ({ isOpen, label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $ui__isOpen = _unfilled_if($scope1_reason, 0), $fg__label = _filled_guard($scope1_reason, 1);
		_if(() => {
			if (isOpen) {
				const $scope4_id = _scope_id();
				_html(`<em>${_text_mark($scope4_id, "a", label, _write_guard($scope1_reason, 1), $scope1_reason, 1)}</em>`);
				_client_guard($scope1_reason, 1) && _patch_render($scope4_id, "a10");
				_scope($scope4_id, { _: _write_if($scope1_reason, 1) && _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["a9"], $scope1_reason, 0);
		$fg__label && _client_guard($scope1_reason, 0) && _patch_render($scope1_id, "a10", "e");
		_write_if($scope1_reason, 0) && _scope($scope1_id, { e: ($ui__isOpen || _unfilled_if($scope1_reason, 1)) && label }) || $fg__label && $ui__isOpen && _patch_write($scope1_id, "xe", label, !_server_guard($scope1_reason, 1));
	}, $scope0_id) };
	const Outer = { content: _content("a2", ({ isOpen, label, show }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $ui__show = _unfilled_if($scope2_reason, 3), $fg__isOpen = _filled_guard($scope2_reason, 1), $fg__label2 = _filled_guard($scope2_reason, 2), $cg__show = _client_guard($scope2_reason, 3);
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				_set_scope_reason(_updates_from($scope2_reason, 1) << 1 | _updates_from($scope2_reason, 2) << 3);
				const $childScope = _peek_scope_id($scope3_id, "a", 0);
				Inner.content({
					isOpen,
					label
				});
				_patch_child_end();
				_client_guard($scope2_reason, 1) && _patch_render($scope3_id, "a7");
				_client_guard($scope2_reason, 2) && _patch_render($scope3_id, "a8");
				_scope($scope3_id, {
					_: _write_if($scope2_reason, 0) && _scope_with_id($scope2_id),
					a: _existing_scope($childScope)
				});
				return 0;
			}
		}, $scope2_id, "a", 1, _write_guard($scope2_reason, 3), 1, 0, 0, ["a6"], $scope2_reason, 3);
		$fg__isOpen && $cg__show && _patch_render($scope2_id, "a7", "d");
		$fg__label2 && $cg__show && _patch_render($scope2_id, "a8", "e");
		_write_if($scope2_reason, 3) && _scope($scope2_id, {
			d: ($ui__show || _unfilled_if($scope2_reason, 1)) && isOpen,
			e: ($ui__show || _unfilled_if($scope2_reason, 2)) && label
		}) || ($fg__isOpen && $ui__show && _patch_write($scope2_id, "xd", isOpen, !_server_guard($scope2_reason, 1)), $fg__label2 && $ui__show && _patch_write($scope2_id, "xe", label, !_server_guard($scope2_reason, 2)));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 3) << 5 | _updates_from($scope0_reason, 4) << 7);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	Outer.content({
		isOpen: input.open,
		label: input.label,
		show: input.show
	});
	_patch_child_end();
	const Tag = input.other ? "div" : Inner;
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 1) ? 0 : Tag, {
		isOpen: true,
		label: input.label + "!"
	}, 16);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	$ui__input_other && _patch_write($scope0_id, "wk", Inner, 1);
	_patch_render($scope0_id, "a4", 0, $scope0_reason, 5);
	_patch_render($scope0_id, "a5", (($fg__input_label ? " g" : "") + ($fg__input_other ? " m" : "")).slice(1));
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, {
		g: input.label,
		j: open,
		k: $ui__input_other && Inner,
		m: Tag,
		a: _existing_scope($childScope2)
	}) || ($fg__input_label && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 3)), $fg__input_other && _patch_write($scope0_id, "xm", Tag, !_server_guard($scope0_reason, 5)));
}, 1);
