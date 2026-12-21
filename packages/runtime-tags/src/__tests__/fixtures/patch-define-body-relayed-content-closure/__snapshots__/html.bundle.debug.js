// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $Body_content__walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)("D%l");
const $Body_content__template = /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}`)($template$1);
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1 !__tests__/template.marko/effect#2; D ;<button> </button>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;b%;<!><!><!>",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5;b%;<!><!><!>",
	"__tests__/template.marko/shell#7": [[
		[],
		[],
		[">#childScope/0>", [[""]]],
		[">#childScope/0>#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Body_content__walks)};${$Body_content__template}`],
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8,<p>off</p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	_if(() => {
		if (filters) {
			const $scope1_id = _scope_id();
			_if(() => {
				if (!filters.on) {
					const $scope6_id = _scope_id();
					_html("<p>off</p>");
					_scope($scope6_id, {}, "__tests__/template.marko", "3:4");
					return 0;
				} else {
					const $scope2_id = _scope_id();
					const Body = { content: _content("__tests__/template.marko/content#0", ({ content }) => {
						const $scope3_id = _scope_id(), $scope3_page = _page_render();
						const $scope3_reason = _scope_reason();
						_html(`<span>${_text_mark($scope3_id, "#text/0", filters.on, 1, 4, 0)}</span>`);
						_set_scope_reason(0);
						const $childScope = _peek_scope_id($scope3_id, "#childScope/1", 0);
						wrap_default({ content });
						_patch_child_end();
						_scope($scope3_id, {
							_: $scope3_page && _unfilled_if() && _scope_with_id($scope2_id),
							"#childScope/1": _existing_scope($childScope)
						}, "__tests__/template.marko", "5:6");
					}, $scope2_id) };
					_if(() => {
						if (filters) {
							const $scope4_id = _scope_id();
							_set_scope_reason(0);
							const $childScope2 = _peek_scope_id($scope4_id, "#childScope/0", 1, 0, $scope2_id);
							Body.content({ content: _content("__tests__/template.marko/content#1", () => {
								const $scope5_reason = _scope_reason();
								const $scope5_id = _scope_id();
								_html(`<button>${_text_mark($scope5_id, "#text/1", filters.on, 1, 4, 0)}</button>${_el_mark($scope5_id, "#button/0")}`);
								_script($scope5_id, "__tests__/template.marko/effect#2");
								_scope($scope5_id, { _: _scope_with_id($scope4_id) }, "__tests__/template.marko", "10:8");
							}, $scope4_id, 0) });
							_patch_child_end($childScope2, $scope2_id);
							_scope($scope4_id, {
								_: _scope_with_id($scope2_id),
								"#childScope/0": _existing_scope($childScope2)
							}, "__tests__/template.marko", "9:6");
							return 0;
						}
					}, $scope2_id, "#text/0", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko/shell#7"]);
					_unfilled_if() && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/filters#6", 0, 1);
					_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4");
					return 1;
				}
			}, $scope1_id, "#text/0", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko/shell#8", "__tests__/template.marko/shell#5"]);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko/shell#4"]);
	_fill_global_subscribe("__tests__/template.marko/global/$global_data#3", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:filters_on", filters?.on, 1);
	_scope($scope0_id, {
		filters,
		filters_on: _unfilled_if() && filters?.on
	}, "__tests__/template.marko", 0, {
		filters: "1:8",
		filters_on: ["filters.on", "1:8"]
	}) || _patch_write($scope0_id, "PatchMarkedWrite:filters", filters);
}, 1);
