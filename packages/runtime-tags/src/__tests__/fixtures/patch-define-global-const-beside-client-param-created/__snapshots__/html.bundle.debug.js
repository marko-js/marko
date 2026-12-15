// template.marko
const $Row_content__walks = "b%c";
const $Row_content__template = "<!><!><!>";
const $template = "<!><!><button class=bump>bump</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<span> </span>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b ;<!><!><button class=bump>bump</button>",
	"__tests__/template.marko_3*shell": [[[[
		">#childScope/0>PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_4*content"
	], "__tests__/template.marko_3_x#0:5/setup"]], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Row_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Row_content__template)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	let x = "1";
	const Row = { content: _content("__tests__/template.marko_1*content", ({ x }) => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		const $Row_content__x__closures = new Set();
		const $scope1_reason = _scope_reason(), $wi__x = _write_if($scope1_reason, 0);
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "#text/0", filters.label + x, 1, 6, 0)}</span>`);
			_unfilled_if() && _patch_subscribe($scope2_id, "__tests__/template.marko_2_filters_label#0:3/subscribe", 0, 1);
			_unfilled_if($scope1_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_x#1:3/subscribe");
			_patch_render($scope2_id, "__tests__/template.marko_2_filters_label#0:3_x#1:3/setup", "^^filters_label", 6, 0);
			_subscribe($Row_content__x__closures, _scope($scope2_id, { _: ($scope1_page && _unfilled_if() || $wi__x) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4"), "__tests__/template.marko_2_x#1:3/subscribe");
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html("x");
		}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_2*content");
		_patch_write($scope1_id, "PatchWrite:x", x, 1);
		_scope($scope1_id, {
			x: ($scope1_page && _unfilled_if() || $wi__x) && x,
			_: ($scope1_page && _unfilled_if() || $wi__x) && _scope_with_id($scope0_id),
			"ClosureScopes:x/8": $wi__x && $Row_content__x__closures
		}, "__tests__/template.marko", "3:2", { x: "3:15" });
	}, $scope0_id) };
	_if(() => {
		if (filters.show) {
			const $scope3_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0, 0, $scope0_id);
			Row.content({ x });
			_patch_child_end($childScope, $scope0_id);
			_scope($scope3_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "9:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko_3*shell"]);
	_html(`<button class=bump>bump</button>${_el_mark($scope0_id, "#button/1")}`);
	_fill_global_subscribe("__tests__/template.marko_0_$global_data#6", $scope0_id);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_x#5/fill", x);
	_scope($scope0_id, {
		filters_label: filters?.label,
		x
	}, "__tests__/template.marko", 0, {
		filters_label: ["filters.label", "1:8"],
		x: "2:6"
	}) || _patch_write($scope0_id, "PatchMarkedWrite:filters_label", filters?.label);
}, 1);
