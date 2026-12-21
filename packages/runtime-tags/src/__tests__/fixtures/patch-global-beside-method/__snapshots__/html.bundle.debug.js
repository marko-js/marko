// tags/child.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko;D ;<p> </p>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_value = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 0));
	const { theme, read } = {
		theme: $global$1.theme,
		read: _bind_resume(function() {
			return input.value;
		}, "__tests__/tags/child.marko/fn/$themeRead#0", $scope0_id)
	};
	_html(`<p>${_text_mark($scope0_id, "#text/0", theme, 1, (2 | $uf__input_value) << 1, 0)}</p>`);
	_fill_global_subscribe("__tests__/tags/child.marko/global/$global_theme#2", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "__tests__/tags/child.marko/effect/read#1", 1, _filled_guard((2 | $uf__input_value) << 1, 0));
	_scope($scope0_id, {
		input_value: input.value,
		read
	}, "__tests__/tags/child.marko", 0, {
		input_value: ["input.value"],
		read: "1:17"
	}) || _filled_guard((2 | $uf__input_value) << 1, 0) && _patch_write($scope0_id, "PatchMarkedWrite:read", read, !_server_guard((2 | $uf__input_value) << 1, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)("D l");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` D l/${_w0}&`)("D l")};${((_w0) => `<button> </button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 0);
	child_default({ value: input.value });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
