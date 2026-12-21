// template.marko
const $setup = [[[
	"Ta",
	"a9",
	"a1"
]], ["a0"]];
_shells({
	a4: "a4",
	a9: "a9;b%;<!><!><span>ok</span>",
	a1: "a1",
	a: [$setup, ";b%b%b ;<!><!><!><button>toggle</button>"],
	a10: "a10;D ;<em> </em>",
	a12: "a12; ; "
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $ui__input_other = _unfilled_if($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_other = _filled_guard($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let open = false;
	const Panel = { content: _content_resume("a4", ({ isOpen, label }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason(), $ui__isOpen = _unfilled_if($scope3_reason, 0);
		_if(() => {
			if (isOpen) {
				const $scope4_id = _scope_id();
				_html(`<em>${_text_mark($scope4_id, "a", label, _write_guard($scope3_reason, 1), $scope3_reason, 1)}</em>`);
				_client_guard($scope3_reason, 1) && _patch_render($scope4_id, "a11");
				_scope($scope4_id, { _: _write_if($scope3_reason, 1) && _scope_with_id($scope3_id) });
				return 0;
			}
		}, $scope3_id, "a", 1, _write_guard($scope3_reason, 0), 1, 0, 0, ["a10"], $scope3_reason, 0);
		_filled_guard($scope3_reason, 1) && $ui__isOpen && _patch_write($scope3_id, "we", label, 1);
		_write_if($scope3_reason, 0) && _scope($scope3_id, { e: ($ui__isOpen || _unfilled_if($scope3_reason, 1)) && label });
	}, $scope0_id) };
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_if(() => {
			if (input.fail) {
				const $scope5_id = _scope_id();
				_html(_text_mark($scope5_id, "a", (() => {
					throw new Error("fail");
				})(), 0, 0, 0));
				_scope($scope5_id, {});
				return 0;
			}
		}, $scope2_id, "a", 1, $wg__input_fail, 1, 0, 0, ["a12"], $scope0_reason, 2);
		_html("<span>ok</span>");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a3", $cg__input_fail);
		$wi__input_fail && _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), $cg__input_fail && "a3", $wg__input_fail);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 1) << 3);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		Panel.content({
			isOpen: true,
			label: input.label
		});
		_patch_child_end();
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), $cg__input_label && "a2", 0);
		_resume_branch($scope1_id);
	}, 0, "a1", "a9");
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : Tag, {
		isOpen: true,
		label: input.label + "!"
	}, 8);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	$ui__input_other && _patch_write($scope0_id, "wj", Panel, 1);
	_patch_render($scope0_id, "a6", 0, $scope0_reason, 3);
	_patch_render($scope0_id, "a7", (($fg__input_label ? " f" : "") + ($fg__input_other ? " l" : "")).slice(1));
	_patch_let($scope0_id, "a5", open);
	_scope($scope0_id, {
		f: input.label,
		i: open,
		j: $ui__input_other && Panel,
		l: Tag,
		n: _write_if($scope0_reason, 1) && $input_label__closures,
		o: $wi__input_fail && _unfilled_if($scope0_reason, 2) && $input_fail__closures
	}) || ($fg__input_label && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a8", "f"), $fg__input_other && _patch_write($scope0_id, "xl", Tag, !_server_guard($scope0_reason, 3)));
}, 1);
