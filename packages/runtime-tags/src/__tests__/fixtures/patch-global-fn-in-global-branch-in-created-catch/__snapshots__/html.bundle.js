// tags/fmt-view.marko
const $template = "<em> </em>";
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
	"a3",
	"a2"
]]];
_shells({
	a2: "a2",
	a3: "a3;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"],
	a1: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template}`]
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
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a6", $cg__input_early);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_early__closures, _scope($scope1_id, { _: $wi__input_early && _scope_with_id($scope0_id) }), $cg__input_early && "a6", $wg__input_early);
		$wg__input_early || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id(), $scope2_page = _page_render();
		const unit = $global$1.unit;
		_unfilled_if() && _patch_write($scope2_id, "xb", unit);
		const fmt = _bind_resume((b) => b + unit, "a0", $scope2_id);
		_if(() => {
			if ($global$1.show) {
				const $scope3_id = _scope_id();
				const $childScope = _peek_scope_id($scope3_id, "a", 0);
				fmt_view_default({ fn: fmt });
				_patch_child_end();
				_scope($scope3_id, {
					_: $scope2_page && _unfilled_if() && _scope_with_id($scope2_id),
					a: _existing_scope($childScope)
				});
				return 0;
			}
		}, $scope2_id, "a", 1, $scope2_page, 1, 0, 0, ["a1"]);
		_fill_global_subscribe("a4", $scope2_id);
		_fill_global_subscribe("a5", $scope2_id);
		_unfilled_if() && _patch_write($scope2_id, "wc", fmt, 1);
		_scope($scope2_id, {
			b: $scope2_page && _unfilled_if() && unit,
			c: _unfilled_if() && fmt
		});
	}, 0, "a2", "a3");
	_scope($scope0_id, { e: $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures });
}, 1);
