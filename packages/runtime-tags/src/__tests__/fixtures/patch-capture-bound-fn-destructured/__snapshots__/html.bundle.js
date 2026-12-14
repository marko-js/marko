// tags/child.marko
const $template = "<button><!>: <!></button>";
const $walks = " D%c%l";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; D%c%;<button><!>: <!></button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}: ${_text_mark($scope0_id, "c", "none", 2, 0, 0)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { f: input.fn }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.fn, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&`)($walks)};${$template}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	_set_scope_reason(($scope0_page ? $uf__input_label : 0) << 1 | $uf__input_label << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		fn: _resume_scoped(() => input.label, "a0", $scope0_id),
		label: input.label
	});
	_patch_child_end();
	_scope($scope0_id, {
		d: input.label,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0));
}, 1);
