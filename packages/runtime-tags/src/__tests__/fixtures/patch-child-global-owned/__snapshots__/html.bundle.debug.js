// tags/g-badge/index.marko
const $template$1 = "<p><!> <!></p>";
const $walks$1 = "D%c%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/g-badge/index.marko": "__tests__/tags/g-badge/index.marko;D%c%;<p><!> <!></p>" });
var g_badge_default = _template("__tests__/tags/g-badge/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.value, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope0_id, "#text/1", $global$1.flag, 2, 4, 0)}</p>`);
	_fill_global_subscribe("__tests__/tags/g-badge/index.marko/global/$global_flag#0", $scope0_id);
	_scope($scope0_id, {}, "__tests__/tags/g-badge/index.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<button>+</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}& l`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}& l`)($walks$1)};${((_w0) => `<main>${_w0}<button>+</button></main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	g_badge_default({ value: count });
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
