// template.marko
const $Row_content__walks = " D l";
const $Row_content__template = "<button> </button>";
const $template = $Row_content__template;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks);
const $setup = [[], ["#childScope/0>__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": `__tests__/template.marko !#childScope/0>__tests__/template.marko/effect#1;${((_w0) => `/${_w0}&`)($Row_content__walks)};${$Row_content__template}` });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const Row = { content: _content("__tests__/template.marko/content#0", ({ label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		let shown = "none";
		_html(`<button>${_text_mark($scope1_id, "#text/1", shown, 1, 0, 0)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, { label }, "__tests__/template.marko", "1:2", { label: "1:15" }) || _filled_guard($scope1_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:label", label, !_server_guard($scope1_reason, 0));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Row.content({ label: input.label });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
