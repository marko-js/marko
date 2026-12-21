// tags/v:panel.marko.css
var v_panel_marko_default = "\n  .panel {\n    color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19child-19client-19html-19style-19text-19only-19holes-1btags-1bpanel-1amarko_0);\n  }\n";

// tags/panel.marko
const $template$1 = "<style></style><div class=panel><p> </p><span> </span><!----></div>";
const $walks$1 = " bE lD l l";
const $setup$1 = [["PatchStyleShell:=#style/0"]];
_shells({ "__tests__/tags/panel.marko": "__tests__/tags/panel.marko PatchStyleShell:=#style/0; bE lD l ;<style></style><div class=panel><p> </p><span> </span><!----></div>" });
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`${_style_html(`${_escape_style_value(input.color, $scope0_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19child-19client-19html-19style-19text-19only-19holes-1btags-1bpanel-1amarko_0", $scope0_reason, 0)};`)}${_el_mark($scope0_id, "#style/0", _write_guard($scope0_reason, 0))}<div class=panel><p>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p><span>${_html_mark($scope0_id, "#text/2", input.html, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</span><!--${_escape_comment(input.note, $scope0_id, "PatchTextContent:#comment/3", $scope0_reason, 3) || " "}-->${_el_mark($scope0_id, "#comment/3", _write_guard($scope0_reason, 3))}</div>`);
	_scope($scope0_id, {}, "__tests__/tags/panel.marko", 0);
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
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html("<main>");
	_set_scope_reason(162 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({
		label: input.label,
		html: `<b>${n}</b>`,
		color: n ? "red" : "blue",
		note: `n${n}`
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		n,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
