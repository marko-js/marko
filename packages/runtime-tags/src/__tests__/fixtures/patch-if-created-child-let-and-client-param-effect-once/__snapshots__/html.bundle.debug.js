// tags/my-tag.marko
const $template$2 = "<button class=inc> </button><em> </em>";
const $walks$2 = " D lD l";
const $setup$2 = [[], ["__tests__/tags/my-tag.marko/effect#1"]];
_shells({ "__tests__/tags/my-tag.marko": "__tests__/tags/my-tag.marko !__tests__/tags/my-tag.marko/effect#1; D lD ;<button class=inc> </button><em> </em>" });
var my_tag_default = _template("__tests__/tags/my-tag.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_v = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}<em>${_text_mark($scope0_id, "#text/2", input.v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_script($scope0_id, "__tests__/tags/my-tag.marko/effect#1");
	_script($scope0_id, "__tests__/tags/my-tag.marko/effect/input_v+n#0", 1, 0, $fg__input_v && "input_v", !_client_guard($scope0_reason, 0) && "__tests__/tags/my-tag.marko/setup/input_v+n#3");
	_patch_let($scope0_id, "__tests__/tags/my-tag.marko/fill/n#2", n);
	_scope($scope0_id, {
		input_v: input.v,
		n
	}, "__tests__/tags/my-tag.marko", 0, {
		input_v: ["input.v"],
		n: "1:6"
	}) || $fg__input_v && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !_server_guard($scope0_reason, 0));
});

// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko;b%;<!><!><!>",
	"__tests__/tags/panel.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2)};${$template$2}`],
	"__tests__/tags/panel.marko/shell#2": "__tests__/tags/panel.marko/shell#2,<p>ok</p>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_error = _write_if($scope0_reason, 0), $ui__input_error = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			my_tag_default({ v: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/panel.marko/setup/input_label#1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/tags/panel.marko", "1:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			$wi__input_error && _scope($scope2_id, {}, "__tests__/tags/panel.marko", "5:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/panel.marko/shell#0", "__tests__/tags/panel.marko/shell#2"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/panel.marko/setup/input_label#1", "input_label");
	_scope($scope0_id, { input_label: $wi__input_error && ($ui__input_error || _unfilled_if($scope0_reason, 1)) && input.label }, "__tests__/tags/panel.marko", 0, { input_label: ["input.label"] }) || $fg__input_label && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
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
