// tags/pick.marko
_shells({ c: "c," });
var pick_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	return input.value + "!";
});

// tags/label.marko
const $template = "<output></output>";
const $setup$1 = [[]];
_shells({ b: "b; ;<output></output>" });
var label_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_get = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<output></output>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input_get);
	_scope($scope0_id, { d: input.get }) || $fg__input_get && _patch_write($scope0_id, "xd", input.get, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b1b/${_w0}&`)(" b")};${((_w0) => `<!><!>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $inputvPick_scope = _peek_scope_id();
	let picked = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.v && pick_default, { value: input.v }, 1, 0, 0, 1, $scope0_reason, 0);
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xg", picked, !_server_guard($scope0_reason, 0));
	_var($scope0_id, "b", $inputvPick_scope, "a1");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "c", 1);
	label_default({ get: _bind_resume(function() {
		return picked;
	}, "a0", $scope0_id) });
	_patch_child_end();
	_scope($scope0_id, {
		g: picked,
		c: _existing_scope($childScope)
	});
}, 1);
