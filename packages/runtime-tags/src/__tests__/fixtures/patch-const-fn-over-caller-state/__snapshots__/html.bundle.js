// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b1: "b1;D ;<span> </span>"
});
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_open = _unfilled_if($scope0_reason, 1), $ui__input_label = _unfilled_if($scope0_reason, 0), $wi__input_open = _write_if($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_label && $ui__input_open && _patch_write($scope0_id, "xd", input.label, !$sg__input_label);
	const read = _bind_resume(function() {
		return input.label;
	}, "b0", $scope0_id);
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "a", read(), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b2");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["b1"], $scope0_reason, 1);
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "b2", "f");
	_scope($scope0_id, {
		d: $wi__input_open && ($ui__input_open || $ui__input_label) && input.label,
		f: $wi__input_open && ($ui__input_open || $ui__input_label) && read
	}) || $fg__input_label && $ui__input_open && _patch_write($scope0_id, "xf", read, !$sg__input_label);
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button>change</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "one";
	_html(`<button>change</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	wrap_default({
		label,
		open: input.open
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", label);
	_scope($scope0_id, {
		f: label,
		b: _existing_scope($childScope)
	});
}, 1);
