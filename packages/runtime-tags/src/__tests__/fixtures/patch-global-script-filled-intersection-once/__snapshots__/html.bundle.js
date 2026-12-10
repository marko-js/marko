// tags/child.marko
const $setup$1 = [[]];
_shells({ b: "b," });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_count = _filled_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_count = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$global();
	_script($scope0_id, "b0", 0, ($fg__input_label || $fg__input_count) && ($cg__input_label || $cg__input_count ? 2 : 1), (($fg__input_label ? " c" : "") + ($fg__input_count ? " d" : "")).slice(1), (!$cg__input_label || !$cg__input_count) && "b1", $scope0_reason, 0);
	_scope($scope0_id, {
		c: input.label,
		d: input.count
	}) || ($fg__input_label && _patch_write($scope0_id, "xc", input.label, !_server_guard($scope0_reason, 1)), $fg__input_count && _patch_write($scope0_id, "xd", input.count, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` /${_w0}&b`)("")};${((_w0) => `<button>add</button>${_w0}`)("")}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>add</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	child_default({
		label: input.label,
		count
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, {
		f: count,
		b: _existing_scope($childScope)
	});
}, 1);
