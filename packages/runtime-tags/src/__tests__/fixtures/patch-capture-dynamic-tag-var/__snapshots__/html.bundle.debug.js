// tags/pick.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/pick.marko": "^__tests__/tags/pick.marko," });
var pick_default = _template("__tests__/tags/pick.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.value + "!";
	return $return;
});

// tags/label.marko
const $template$1 = "<output></output>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/label.marko": "__tests__/tags/label.marko; ;<output></output>" });
var label_default = _template("__tests__/tags/label.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_get = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_script($scope0_id, "__tests__/tags/label.marko/effect/get#0", 1, $fg__input_get);
	_scope($scope0_id, { get: input.get }, "__tests__/tags/label.marko", 0, { get: "1:10" }) || $fg__input_get && _patch_write($scope0_id, "PatchMarkedWrite:get", input.get, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b1b/${_w0}&`)(" b");
const $setup = [
	[],
	[],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b1b/${_w0}&`)(" b")};${((_w0) => `<!><!>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $inputvPick_scope = _peek_scope_id();
	let picked = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.v && pick_default, { value: input.v }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:picked", picked, !_server_guard($scope0_reason, 0));
	_var($scope0_id, "#scopeOffset/1", $inputvPick_scope, "__tests__/template.marko/var/picked#1");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 1);
	label_default({ get: _bind_resume(function() {
		return picked;
	}, "__tests__/template.marko/fn/$get#0", $scope0_id) });
	_patch_child_end();
	_scope($scope0_id, {
		picked,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { picked: "2:21" });
}, 1);
