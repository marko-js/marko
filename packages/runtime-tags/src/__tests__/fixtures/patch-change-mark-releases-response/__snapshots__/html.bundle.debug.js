// tags/reader.marko
const $template$1 = "<output></output>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/reader.marko": "__tests__/tags/reader.marko; ;<output></output>" });
var reader_default = _template("__tests__/tags/reader.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_read = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const read = input.read;
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_script($scope0_id, "__tests__/tags/reader.marko/effect/read#0", 1, $fg__input_read);
	_scope($scope0_id, { read }, "__tests__/tags/reader.marko", 0, { read: "1:8" }) || $fg__input_read && _patch_write($scope0_id, "PatchMarkedWrite:read", read, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output></output><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b%b/${_w0}&b`)(" b");
const $Reader_withLoadAssets = withLoadAssets(() => reader_default, "__tests__/tags/reader.marko", flush, "ready:__tests__/tags/reader.marko");
const $setup = [
	[],
	[],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b%b/${_w0}&b`)(" b")};${((_w0) => `<output></output><!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 0);
	$Reader_withLoadAssets({ read: _bind_resume(function() {
		return input.title + "!";
	}, "__tests__/template.marko/fn/$read#0", $scope0_id) });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect/input_title#1", 1, $fg__input_title);
	_scope($scope0_id, {
		input_title: input.title,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_title: ["input.title"] });
}, 1);
