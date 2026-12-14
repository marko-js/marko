// tags/fmt-view.marko
const $setup$1 = [[]];
_shells({ b: "b;D ;<em> </em>" });
var fmt_view_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	_html(`<em>${_text_mark($scope0_id, "a", input.fn($global$2.brand), 1, (2 | $uf__input) << 1, 0)}</em>`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input) << 1, 0) && _patch_write($scope0_id, "wc", input, 1);
	_scope($scope0_id, { c: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input });
});

// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a4",
	"a3"
]]];
_shells({
	a3: [[
		[],
		[],
		["a>", $setup$1]
	]],
	a4: "a4;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_early = _client_guard($scope0_reason, 0), $wg__input_early = _write_guard($scope0_reason, 0), $wi__input_early = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_early__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.early ? boom("early") : "ok", $wg__input_early, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a2", $cg__input_early);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_early__closures, _scope($scope1_id, { _: $wi__input_early && _scope_with_id($scope0_id) }), $cg__input_early && "a2", $wg__input_early);
		$wg__input_early || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id(), $scope2_page = _page_render();
		const unit = $global$1.unit;
		_unfilled_if() && _patch_write($scope2_id, "xb", unit);
		const fmt = _bind_resume((b) => b + unit, "a0", $scope2_id);
		const $childScope = _peek_scope_id($scope2_id, "a", 0);
		fmt_view_default({ fn: fmt });
		_patch_child_end();
		_fill_global_subscribe("a1", $scope2_id);
		_scope($scope2_id, {
			b: $scope2_page && _unfilled_if() && unit,
			a: _existing_scope($childScope)
		});
	}, 0, "a3", "a4");
	_scope($scope0_id, { e: $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures });
}, 1);
