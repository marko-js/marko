// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
_shells({
	a2: "a2",
	a3: `a3;${/*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&b`)($Panel_content__walks, $Panel_content__walks)};${/*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!>`)($Panel_content__template, $Panel_content__template)}`,
	a: "a !a7;b%b%b ;<!><!><!><button>toggle</button>",
	a4: [[[["Pa", "a3"]]], ";b%;<!><!><!>"],
	a1: "a1;D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 5), $ui__input_show = _unfilled_if($scope0_reason, 3), $ui__input_other = _unfilled_if($scope0_reason, 6), $fg__input_promise = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 5), $fg__input_other = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let open = false;
	const Panel = { content: _content_resume("a2", ({ isOpen, label }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason(), $ui__isOpen = _unfilled_if($scope3_reason, 0);
		_if(() => {
			if (isOpen) {
				const $scope4_id = _scope_id();
				_html(`<em>${_text_mark($scope4_id, "a", label, _write_guard($scope3_reason, 1), $scope3_reason, 1)}</em>`);
				_client_guard($scope3_reason, 1) && _patch_render($scope4_id, "a0");
				_scope($scope4_id, { _: _write_if($scope3_reason, 1) && _scope_with_id($scope3_id) });
				return 0;
			}
		}, $scope3_id, "a", 1, _write_guard($scope3_reason, 0), 1, 0, 0, ["a1"], $scope3_reason, 0);
		_filled_guard($scope3_reason, 1) && $ui__isOpen && _patch_write($scope3_id, "we", label, 1);
		_write_if($scope3_reason, 0) && _scope($scope3_id, { e: ($ui__isOpen || _unfilled_if($scope3_reason, 1)) && label });
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.promise, (value) => {
				const $scope2_id = _scope_id();
				_set_scope_reason(_updates_from($scope0_reason, 4) << 3);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				Panel.content({
					isOpen: true,
					label: value
				});
				_patch_child_end();
				_set_scope_reason(_updates_from($scope0_reason, 5) << 3);
				const $childScope2 = _peek_scope_id($scope2_id, "b", 1);
				Panel.content({
					isOpen: true,
					label: input.label
				});
				_patch_child_end();
				_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "a5", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 5) && $input_label__closures, _scope($scope2_id, {
					a: _existing_scope($childScope),
					b: _existing_scope($childScope2)
				}), $cg__input_label && "a5", 0);
				_resume_branch($scope2_id);
			}, 1, 0, 0, 0, $scope0_reason, 4);
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "a6");
			_write_if($scope0_reason, 2) && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["a4"], $scope0_reason, 3);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 1) ? 0 : Tag, {
		isOpen: true,
		label: input.label + "!"
	}, 16);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a7");
	$ui__input_other && _patch_write($scope0_id, "wk", Panel, 1);
	$fg__input_promise && $cg__input_show && _patch_render($scope0_id, "a6", "g");
	_patch_render($scope0_id, "a9", 0, $scope0_reason, 6);
	_patch_render($scope0_id, "a10", (($fg__input_label ? " h" : "") + ($fg__input_other ? " m" : "")).slice(1));
	_patch_let($scope0_id, "a11", open);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 3) && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.promise,
		h: input.label,
		j: open,
		k: $ui__input_other && Panel,
		m: Tag,
		p: _write_if($scope0_reason, 5) && $input_label__closures
	}) || ($fg__input_promise && $ui__input_show && _patch_write($scope0_id, "xg", input.promise, !_server_guard($scope0_reason, 4)), $fg__input_label && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 5)) && $cg__input_show && _patch_subscribers($scope0_id, "a8", "h"), $fg__input_other && _patch_write($scope0_id, "xm", Tag, !_server_guard($scope0_reason, 6)));
}, 1);
