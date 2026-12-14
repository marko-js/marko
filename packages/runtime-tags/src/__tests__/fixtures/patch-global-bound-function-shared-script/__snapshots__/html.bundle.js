// tags/kid.marko
const $setup$1 = [[]];
_shells({ b: "b," });
var kid_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_k = _filled_guard($scope0_reason, 0), $uf__input_k = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	$fg__input_k && _patch_write($scope0_id, "xc", input.k, !_server_guard($scope0_reason, 0));
	const read = _bind_resume(() => input.k + $global$1.theme, "b0", $scope0_id);
	_fill_global_subscribe("b1", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "b2", 0, $fg__input_k);
	_script($scope0_id, "b3", 0, _filled_guard((2 | $uf__input_k) << 1, 0));
	_scope($scope0_id, {
		c: input.k,
		e: read
	}) || _filled_guard((2 | $uf__input_k) << 1, 0) && _patch_write($scope0_id, "xe", read, !_server_guard((2 | $uf__input_k) << 1, 0));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` D /${_w0}&l%c`)("")};${((_w0) => `<button> </button>${_w0}<!><!>`)("")}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	kid_default({ k: input.k });
	_patch_child_end();
	_if(() => {}, $scope0_id, "d");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_scope($scope0_id, {
		h: n,
		c: _existing_scope($childScope)
	});
}, 1);
