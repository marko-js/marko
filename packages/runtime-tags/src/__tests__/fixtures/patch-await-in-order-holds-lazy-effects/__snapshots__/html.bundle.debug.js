// child.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $setup$1 = [[], ["__tests__/child.marko/effect#0"]];
_shells({ "__tests__/child.marko": "__tests__/child.marko !__tests__/child.marko/effect#0; D ;<button> </button>" });
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_scope($scope0_id, {
		input_valueChange: input.valueChange,
		input_value: input.value
	}, "__tests__/child.marko", 0, {
		input_valueChange: ["input.valueChange"],
		input_value: ["input.value"]
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_valueChange", input.valueChange, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 1)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<p> </p><!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&D l%c`)($walks$1);
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush$1, "ready:__tests__/child.marko");
const $setup = [
	[["PatchAwaitBody:#text/3", "__tests__/template.marko/shell#2"]],
	[],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;D ;<div> </div>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b%b/${_w0}&D l%c`)($walks$1)};${((_w0) => `<!><!>${_w0}<p> </p><!><!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let value = 0;
	_set_scope_reason(8);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	$Child_withLoadAssets({
		value,
		valueChange: _resume_scoped((_new_value) => value = _new_value, "__tests__/template.marko/fn/$valueChange#0", $scope0_id)
	});
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 0)}</p>`);
	_await($scope0_id, "#text/3", resolveAfter(input.label, 3), (v) => {
		const $scope1_id = _scope_id();
		_html(`<div>${_text_mark($scope1_id, "#text/0", v, $wg__input_label, $scope0_reason, 0)}</div>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "6:2");
	}, 1, 0, 1, $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/template.marko/fill/value#1", value);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
	$wg__input_label || _resume_branch($scope0_id);
}, 1);
