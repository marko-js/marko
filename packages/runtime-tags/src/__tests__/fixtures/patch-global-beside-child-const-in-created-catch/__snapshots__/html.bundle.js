// tags/unit-view.marko
const $setup$1 = [[]];
_shells({ b: "b;D ;<em> </em>" });
var unit_view_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const unit = "km";
	_html(`<em>${_text_mark($scope0_id, "a", $global$1.brand + unit, 1, 4, 0)}</em>`);
	_fill_global_subscribe("b0", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "wb", unit, 1);
	_scope($scope0_id, { b: _unfilled_if() && unit });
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
		const $childScope = _peek_scope_id($scope2_id, "a", 0);
		unit_view_default({});
		_patch_child_end();
		_scope($scope2_id, { a: _existing_scope($childScope) });
	}, 0, "a1", "a2");
	_scope($scope0_id, { e: $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures });
}, 1);
