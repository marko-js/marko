// tags/read.marko
const $template$2 = "<button> </button>";
const $walks$2 = " D l";
const $setup$2 = [[], ["__tests__/tags/read.marko/effect#0"]];
_shells({ "__tests__/tags/read.marko": "__tests__/tags/read.marko !__tests__/tags/read.marko/effect#0; D ;<button> </button>" });
var read_default = _template("__tests__/tags/read.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.theme, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/read.marko/effect#0");
	_scope($scope0_id, { input }, "__tests__/tags/read.marko", 0, { input: 0 }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input", input, !_server_guard($scope0_reason, 0));
});

// tags/child.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2);
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/child.marko": [$setup$1, `;${((_w0) => `/${_w0}&`)($walks$2)};${$template$2}`] });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_value = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 0));
	_set_scope_reason((2 | $uf__input_value) << 1 | (2 | $uf__input_value) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	read_default({
		value: _bind_resume(function() {
			return input.value;
		}, "__tests__/tags/child.marko/fn/$value#0", $scope0_id),
		theme: $global$1.theme
	});
	_patch_child_end();
	_fill_global_subscribe("__tests__/tags/child.marko/global/$global_theme#1", $scope0_id, _client_guard($scope0_reason, 0));
	_scope($scope0_id, {
		input_value: input.value,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/child.marko", 0, { input_value: ["input.value"] });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` D l/${_w0}&`)($walks$1)};${((_w0) => `<button> </button>${_w0}`)($template$1)}`] });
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
