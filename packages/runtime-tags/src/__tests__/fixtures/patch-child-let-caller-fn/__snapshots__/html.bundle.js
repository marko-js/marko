// tags/outer.marko
const $template = "<p> </p>";
const $setup$1 = [[]];
_shells({ b: "b !;D ;<p> </p>" });
var outer_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let fns = { f: input.fmt };
	_html(`<p>${_text_mark($scope0_id, "a", fns.f(input.label))}</p>`);
	!_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "b0", $fg__input_label && "e");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b1", fns);
	_scope($scope0_id, {
		e: input.label,
		f: _write_if($scope0_reason, 1) && fns
	}) || $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	["a1"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}& D l`)("D l")};${((_w0) => `${_w0}<button> </button>`)($template)}`] });
function $fn(v) {
	return "f-" + v;
}
_resume("a0", $fn);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const fn = $fn;
	_set_scope_reason(_updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	outer_default({
		fmt: fn,
		label: input.label
	});
	_patch_child_end();
	let x = 0;
	_html(`<button>${_text_mark($scope0_id, "c", x)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", x);
	_scope($scope0_id, {
		h: x,
		a: _existing_scope($childScope)
	});
}, 1);
