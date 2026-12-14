// tags/panel.marko
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b3: "b3;D ;<em> </em>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_unit = _client_guard($scope0_reason, 1), $ui__input_unit__OR__input_show = _unfilled_if($scope0_reason, 0), $ui__input_unit = _unfilled_if($scope0_reason, 1), $sg__input_unit = _server_guard($scope0_reason, 1), $fg__input_unit = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	$fg__input_unit && ($ui__input_unit__OR__input_show || _unfilled_if()) && _patch_write($scope0_id, "xd", input.unit, !$sg__input_unit);
	const fmt = _bind_resume((b) => b + input.unit, "b0", $scope0_id);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", fmt($global$1.brand), 1, (2 | _updates_from($scope0_reason, 1)) << 1, 0)}</em>`);
			_fill_global_subscribe("b1", $scope1_id, $cg__input_unit);
			$cg__input_unit && _patch_render($scope1_id, "b2");
			_scope($scope1_id, { _: ($scope0_page && _unfilled_if() || _write_if($scope0_reason, 1)) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["b3"], $scope0_reason, 2);
	$fg__input_unit && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "b2", "f");
	_scope($scope0_id, {
		d: ($ui__input_unit__OR__input_show || $ui__input_unit || _unfilled_if()) && input.unit,
		f: ($ui__input_unit__OR__input_show || $ui__input_unit || _unfilled_if()) && fmt
	}) || $fg__input_unit && ($ui__input_unit__OR__input_show || _unfilled_if()) && _patch_write($scope0_id, "xf", fmt, !$sg__input_unit);
});

// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a2",
	"a1"
]]];
_shells({
	a1: [[
		[],
		[],
		["a>", $setup$1]
	]],
	a2: "a2;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_early = _client_guard($scope0_reason, 0), $wg__input_early = _write_guard($scope0_reason, 0), $wi__input_early = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_early__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.early ? boom("early") : "ok", $wg__input_early, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_early);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_early__closures, _scope($scope1_id, { _: $wi__input_early && _scope_with_id($scope0_id) }), $cg__input_early && "a0", $wg__input_early);
		$wg__input_early || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "a", 0);
		panel_default({
			unit: "km",
			show: true
		});
		_patch_child_end();
		_scope($scope2_id, { a: _existing_scope($childScope) });
	}, 0, "a1", "a2");
	_scope($scope0_id, { e: $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures });
}, 1);
