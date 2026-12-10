// tags/panel.marko
const $template = "<style></style><div class=panel><p> </p><span> </span><!----></div>";
const $walks = " bE lD l l";
const $setup$1 = [["Q=a"]];
_shells({ b: "b Q=a; bE lD l ;<style></style><div class=panel><p> </p><span> </span><!----></div>" });
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`${_style_html(`${_escape_style_value(input.color, $scope0_id, "a", "--M_b0", $scope0_reason, 0)};`)}${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}<div class=panel><p>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p><span>${_html_mark($scope0_id, "c", input.html, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</span><!--${_escape_comment(input.note, $scope0_id, "md", $scope0_reason, 3) || " "}-->${_el_mark($scope0_id, "d", _write_guard($scope0_reason, 3))}</div>`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D/${_w0}& l`)($walks)};${((_w0) => `<main>${_w0}<button>+</button></main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html("<main>");
	_set_scope_reason(162 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	panel_default({
		label: input.label,
		html: `<b>${n}</b>`,
		color: "blue",
		note: `n${n}`
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_scope($scope0_id, {
		f: n,
		a: _existing_scope($childScope)
	});
}, 1);
