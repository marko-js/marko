// tags/read.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $setup$2 = [[], ["c0"]];
_shells({ c: "c !c0; D ;<button> </button>" });
var read_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "b", input.theme, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0");
	_scope($scope0_id, { d: input }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input, !_server_guard($scope0_reason, 0));
});

// tags/child.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({ b: [$setup$1, `;${((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`] });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_value = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.value, !_server_guard($scope0_reason, 0));
	_set_scope_reason((2 | $uf__input_value) << 1 | (2 | $uf__input_value) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	read_default({
		value: _bind_resume(function() {
			return input.value;
		}, "b0", $scope0_id),
		theme: $global$1.theme
	});
	_patch_child_end();
	_fill_global_subscribe("b1", $scope0_id, _client_guard($scope0_reason, 0));
	_scope($scope0_id, {
		d: input.value,
		a: _existing_scope($childScope)
	});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` D l/${_w0}&`)($walks)};${((_w0) => `<button> </button>${_w0}`)($template)}`] });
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
