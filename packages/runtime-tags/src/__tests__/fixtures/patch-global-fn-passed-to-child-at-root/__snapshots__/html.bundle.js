// tags/fmt-view.marko
const $template = "<em> </em>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<em> </em>" });
var fmt_view_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<em>${_text_mark($scope0_id, "a", input.fn($global$1.brand), 1, (2 | $uf__input) << 1, 0)}</em>`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input) << 1, 0) && _patch_write($scope0_id, "wc", input, 1);
	_scope($scope0_id, { c: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input });
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&`)("D l")};${$template}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const unit = $global().unit;
	_unfilled_if() && _patch_write($scope0_id, "xb", unit);
	const fmt = _bind_resume((b) => b + unit, "a0", $scope0_id);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	fmt_view_default({ fn: fmt });
	_patch_child_end();
	_fill_global_subscribe("a1", $scope0_id);
	_scope($scope0_id, {
		b: $scope0_page && _unfilled_if() && unit,
		a: _existing_scope($childScope)
	});
}, 1);
