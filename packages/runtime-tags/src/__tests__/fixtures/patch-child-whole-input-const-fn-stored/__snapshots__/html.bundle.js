// tags/card.marko
const $template = "<output></output>";
function pick(input) {
	return input.fn;
}
const $setup$1 = [[]];
_shells({ b: "b; ;<output></output>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const g = pick(input);
	_html(`<output></output>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input);
	_scope($scope0_id, { d: g }) || $fg__input && _patch_write($scope0_id, "xd", g, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&`)(" b")};${$template}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0));
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	card_default({ fn: _bind_resume(function() {
		return "f:" + input.label;
	}, "a0", $scope0_id) });
	_patch_child_end();
	_scope($scope0_id, {
		d: input.label,
		a: _existing_scope($childScope)
	});
}, 1);
