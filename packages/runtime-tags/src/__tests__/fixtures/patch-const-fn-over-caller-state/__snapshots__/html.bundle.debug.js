// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>",
	"__tests__/tags/wrap.marko/shell#1": "__tests__/tags/wrap.marko/shell#1;D ;<span> </span>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_open = _unfilled_if($scope0_reason, 1), $ui__input_label = _unfilled_if($scope0_reason, 0), $wi__input_open = _write_if($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_label && $ui__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label);
	const read = _bind_resume(function() {
		return input.label;
	}, "__tests__/tags/wrap.marko/fn/$read#0", $scope0_id);
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "#text/0", read(), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/wrap.marko/setup/read#2");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/wrap.marko/shell#1"], $scope0_reason, 1);
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/read#2", "read");
	_scope($scope0_id, {
		input_label: $wi__input_open && ($ui__input_open || $ui__input_label) && input.label,
		read: $wi__input_open && ($ui__input_open || $ui__input_label) && read
	}, "__tests__/tags/wrap.marko", 0, {
		input_label: ["input.label"],
		read: "1:8"
	}) || $fg__input_label && $ui__input_open && _patch_write($scope0_id, "PatchMarkedWrite:read", read, !$sg__input_label);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>change</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button>change</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "one";
	_html(`<button>change</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	wrap_default({
		label,
		open: input.open
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/label#1", label);
	_scope($scope0_id, {
		label,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);
