// tags/preview.marko
const $template$1 = "<output> </output>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/preview.marko": "__tests__/tags/preview.marko;D ;<output> </output>" });
var preview_default = _template("__tests__/tags/preview.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_page = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const next = input.page + 1;
	_html(`<output>${_text_mark($scope0_id, "#text/0", $global$1.prefix + next, 1, (2 | $uf__input_page) << 1, 0)}</output>`);
	_fill_global_subscribe("__tests__/tags/preview.marko/global/$global_prefix#0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_page) << 1, 0) && _patch_write($scope0_id, "PatchWrite:next", next, 1);
	_scope($scope0_id, { next: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && next }, "__tests__/tags/preview.marko", 0, { next: "1:8" });
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": [[
		[],
		["__tests__/template.marko/effect#0"],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l")};${/*@__PURE__*/ ((_w0) => `<button>next</button>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let page = 1;
			_html(`<button>next</button>${_el_mark($scope1_id, "#button/0")}`);
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			preview_default({ page });
			_patch_child_end();
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_patch_let($scope1_id, "__tests__/template.marko/fill/page#2", page);
			_scope($scope1_id, {
				page,
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2", { page: "2:8" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
