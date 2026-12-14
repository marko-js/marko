// tags/dump/index.marko
const $template = "<p> </p>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<p> </p>" });
var dump_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", input.format(input.value), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D/${_w0}& l`)("D l")};${((_w0) => `<main>${_w0}<button>+</button></main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_suffix = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	dump_default({
		value: count,
		format: (v) => v + input.suffix
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", $fg__input_suffix && "e");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, {
		e: input.suffix,
		f: count,
		a: _existing_scope($childScope)
	}) || $fg__input_suffix && _patch_write($scope0_id, "xe", input.suffix, !_server_guard($scope0_reason, 0));
}, 1);
