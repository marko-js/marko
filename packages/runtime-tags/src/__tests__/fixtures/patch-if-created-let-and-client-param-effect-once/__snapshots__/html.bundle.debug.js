// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko;b%;<!><!><!>",
	"__tests__/tags/panel.marko/shell#2": "__tests__/tags/panel.marko/shell#2 !__tests__/tags/panel.marko/effect#1; D lD ;<button class=inc> </button><em> </em>",
	"__tests__/tags/panel.marko/shell#6": "__tests__/tags/panel.marko/shell#6,<p>ok</p>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			let n = 0;
			_html(`<button class=inc>${_text_mark($scope1_id, "#text/1", n)}</button>${_el_mark($scope1_id, "#button/0")}<em>${_text_mark($scope1_id, "#text/2", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_script($scope1_id, "__tests__/tags/panel.marko/effect#1");
			$cg__input_label && _patch_render($scope1_id, "__tests__/tags/panel.marko/setup/input_label#4");
			_script($scope1_id, "__tests__/tags/panel.marko/effect/input_label+n#0", 1, 0, _filled_guard($scope0_reason, 1) && "^input_label", !$cg__input_label && "__tests__/tags/panel.marko/setup/input_label+n#5");
			_patch_let($scope1_id, "__tests__/tags/panel.marko/fill/n#3", n);
			_scope($scope1_id, {
				n,
				_: _scope_with_id($scope0_id)
			}, "__tests__/tags/panel.marko", "1:2", { n: "3:8" });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			_write_if($scope0_reason, 0) && _scope($scope2_id, {}, "__tests__/tags/panel.marko", "11:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/panel.marko/shell#2", "__tests__/tags/panel.marko/shell#6"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/panel.marko/setup/input_label#4", "input_label");
	_scope($scope0_id, { input_label: input.label }, "__tests__/tags/panel.marko", 0, { input_label: ["input.label"] }) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		label,
		error: input.error
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/label#1", label);
	_scope($scope0_id, {
		label,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);
