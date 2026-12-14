// template.marko
const $Panel_content__walks = "D l%c";
const $Panel_content__template = "<span> </span><!><!>";
_shells({
	a2: "a2 a5",
	a: "a !a7;b%b%b ;<!><!><!><button id=t>toggle</button>",
	a3: `a3 >a>a5;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Panel_content__walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Panel_content__template)}`,
	a1: "a1 a11;D%b%;<em><!><!></em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $ui__input_other = _unfilled_if($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 2), $fg__input_other = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = false;
	const Panel = { content: _content_resume("a2", ({ isOpen, label }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $wi__isOpen = _write_if($scope2_reason, 0), $ui__isOpen = _unfilled_if($scope2_reason, 0);
		let n = 1;
		_html(`<span>${_text_mark($scope2_id, "a", "c")}</span>`);
		_if(() => {
			if (isOpen) {
				const $scope3_id = _scope_id();
				_html(`<em>${_text_mark($scope3_id, "a", label, _write_guard($scope2_reason, 1), $scope2_reason, 1)}${_text_mark($scope3_id, "b", n, 2)}</em>`);
				_client_guard($scope2_reason, 1) && _patch_render($scope3_id, "a0");
				_scope($scope3_id, { _: _scope_with_id($scope2_id) });
				return 0;
			}
		}, $scope2_id, "b", 1, _write_guard($scope2_reason, 0), 1, 0, 0, ["a1"], $scope2_reason, 0);
		_filled_guard($scope2_reason, 1) && $ui__isOpen && _patch_write($scope2_id, "wf", label, 1);
		_patch_let($scope2_id, "a4", n);
		_subscribe($open__closures, _scope($scope2_id, {
			f: $wi__isOpen && ($ui__isOpen || _unfilled_if($scope2_reason, 1)) && label,
			g: $wi__isOpen && n,
			_: _scope_with_id($scope0_id)
		}), "a5");
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0, 0, $scope0_id);
			Panel.content({
				isOpen: true,
				label: input.label
			});
			_patch_child_end($childScope, $scope0_id);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a6");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a3"], $scope0_reason, 1);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 3) ? 0 : Tag, {
		isOpen: true,
		label: "y"
	}, 8);
	_html(`<button id=t>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a7");
	$ui__input_other && _patch_write($scope0_id, "wj", Panel, 1);
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a6", "g");
	_patch_render($scope0_id, "a8", 0, $scope0_reason, 3);
	_patch_render($scope0_id, "a9", $fg__input_other && "l");
	_patch_let($scope0_id, "a10", open);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		i: open,
		j: $ui__input_other && Panel,
		l: Tag,
		o: $open__closures
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2)), $fg__input_other && _patch_write($scope0_id, "xl", Tag, !_server_guard($scope0_reason, 3)));
}, 1);
