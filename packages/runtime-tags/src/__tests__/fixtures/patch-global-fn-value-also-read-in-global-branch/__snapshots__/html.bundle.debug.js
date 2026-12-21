// tags/fmt-view.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/fmt-view.marko": "__tests__/tags/fmt-view.marko;D ;<em> </em>" });
var fmt_view_default = _template("__tests__/tags/fmt-view.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.fn($global$2.brand), 1, (2 | $uf__input) << 1, 0)}</em>`);
	_fill_global_subscribe("__tests__/tags/fmt-view.marko/global/$global_brand#0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input", input, 1);
	_scope($scope0_id, { input: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input }, "__tests__/tags/fmt-view.marko", 0, { input: 0 });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<i> </i><!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&D l%c`)("D l");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&D l%c`)("D l")};${((_w0) => `${_w0}<i> </i><!><!>`)($template$1)}`],
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;D ;<span> </span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const unit = $global$1.unit;
	_unfilled_if() && _patch_write($scope0_id, "PatchMarkedWrite:unit", unit);
	const fmt = _bind_resume((b) => b + unit, "__tests__/template.marko/fn/$fmt#0", $scope0_id);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	fmt_view_default({ fn: fmt });
	_patch_child_end();
	_html(`<i>${_text_mark($scope0_id, "#text/1", $global$1.brand + ":" + unit, 1, 4, 0)}</i>`);
	_if(() => {
		if ($global$1.show) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "#text/0", unit, 1, 4, 0)}</span>`);
			_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko/shell#4"]);
	_fill_global_subscribe("__tests__/template.marko/global/$global_brand#1", $scope0_id);
	_fill_global_subscribe("__tests__/template.marko/global/$global_unit#2", $scope0_id);
	_fill_global_subscribe("__tests__/template.marko/global/$global_show#3", $scope0_id);
	_scope($scope0_id, {
		unit: $scope0_page && _unfilled_if() && unit,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { unit: "1:8" });
}, 1);
