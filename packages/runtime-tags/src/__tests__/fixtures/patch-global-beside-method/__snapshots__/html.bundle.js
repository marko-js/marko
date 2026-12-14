// tags/child.marko
const $template = "<p> </p>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<p> </p>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_value = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.value, !_server_guard($scope0_reason, 0));
	const { theme, read } = {
		theme: $global$1.theme,
		read: _bind_resume(function() {
			return input.value;
		}, "b0", $scope0_id)
	};
	_html(`<p>${_text_mark($scope0_id, "a", theme, 1, (2 | $uf__input_value) << 1, 0)}</p>`);
	_fill_global_subscribe("b1", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "b2", 1, _filled_guard((2 | $uf__input_value) << 1, 0));
	_scope($scope0_id, {
		d: input.value,
		h: read
	}) || _filled_guard((2 | $uf__input_value) << 1, 0) && _patch_write($scope0_id, "xh", read, !_server_guard((2 | $uf__input_value) << 1, 0));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` D l/${_w0}&`)("D l")};${((_w0) => `<button> </button>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	child_default({ value: input.value });
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, {
		g: count,
		c: _existing_scope($childScope)
	});
}, 1);
