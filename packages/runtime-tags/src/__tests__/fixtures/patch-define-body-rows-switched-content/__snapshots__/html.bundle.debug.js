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
const $Body_content__walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)("D%l");
const $Body_content__template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($template$1);
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2 !__tests__/template.marko/effect#3; Db%;<i>B <!></i>",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#1; Db%;<i>A <!></i>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#8": [[
		[],
		[],
		[">#childScope/0>", [[""]]],
		[">#childScope/0>#childScope/2>", $setup$1],
		[">#childScope/0>", [[], ["__tests__/template.marko/effect#5"]]]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Body_content__walks)};${$Body_content__template}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	const A = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<i>A ${_text_mark($scope1_id, "#text/1", filters.on, 2, 4, 0)}</i>${_el_mark($scope1_id, "#i/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2");
	}, $scope0_id) };
	const B = { content: _content_resume("__tests__/template.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<i>B ${_text_mark($scope2_id, "#text/1", filters.on, 2, 4, 0)}</i>${_el_mark($scope2_id, "#i/0")}`);
		_script($scope2_id, "__tests__/template.marko/effect#3");
		_scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
	}, $scope0_id) };
	const Body = { content: _content("__tests__/template.marko/content#4", () => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<button>${_text_mark($scope3_id, "#text/1", filters.on, 1, 4, 0)}</button>${_el_mark($scope3_id, "#button/0")}`);
		const $childScope = _peek_scope_id($scope3_id, "#childScope/2", 0);
		wrap_default({ content: filters.b ? B : A });
		_patch_child_end();
		_script($scope3_id, "__tests__/template.marko/effect#5");
		_unfilled_if() && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/filters_b#7", 0, 1);
		_scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/2": _existing_scope($childScope)
		}, "__tests__/template.marko", "4:2");
	}, $scope0_id) };
	_for_of([1], (x) => {
		const $scope4_id = _scope_id();
		const $childScope2 = _peek_scope_id($scope4_id, "#childScope/0", 1, 0, $scope0_id);
		Body.content({});
		_patch_child_end($childScope2, $scope0_id);
		_scope($scope4_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "8:2");
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#8", 0, 0);
	_fill_global_subscribe("__tests__/template.marko/global/$global_data#6", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:filters_on", filters?.on, 1);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:A", A, 1);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:B", B, 1);
	_scope($scope0_id, {
		filters,
		filters_on: _unfilled_if() && filters?.on,
		A: _unfilled_if() && A,
		B: _unfilled_if() && B
	}, "__tests__/template.marko", 0, {
		filters: "1:8",
		filters_on: ["filters.on", "1:8"],
		A: "2:9",
		B: "3:9"
	}) || _patch_write($scope0_id, "PatchMarkedWrite:filters", filters);
}, 1);
