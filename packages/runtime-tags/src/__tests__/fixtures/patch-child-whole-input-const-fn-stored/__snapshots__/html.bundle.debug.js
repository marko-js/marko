// tags/card.marko
const $template$1 = "<output></output>";
const $walks$1 = " b";
function pick(input) {
	return input.fn;
}
const $setup$1 = [[]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko; ;<output></output>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const g = pick(input);
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_script($scope0_id, "__tests__/tags/card.marko/effect/g#0", 1, $fg__input);
	_scope($scope0_id, { g }, "__tests__/tags/card.marko", 0, { g: "4:8" }) || $fg__input && _patch_write($scope0_id, "PatchMarkedWrite:g", g, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)(" b")};${$template$1}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	card_default({ fn: _bind_resume(function() {
		return "f:" + input.label;
	}, "__tests__/template.marko/fn/$fn#0", $scope0_id) });
	_patch_child_end();
	_scope($scope0_id, {
		input_label: input.label,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] });
}, 1);
