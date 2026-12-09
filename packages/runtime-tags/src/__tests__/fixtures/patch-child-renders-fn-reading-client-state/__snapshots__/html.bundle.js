// tags/card.marko
const $template = "<p> </p>";
const $setup$1 = [[]];
_shells({ b: "b !;D ;<p> </p>" });
function $g() {
	return "-";
}
_resume("b0", $g);
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	const g = input.fn;
	_html(`<p>${_text_mark($scope0_id, "a", g())}</p>`);
	_script($scope0_id, "b1");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b2", $fg__input_fn && "d");
	_patch_let($scope0_id, "b3", open);
	_scope($scope0_id, {
		d: input.fn,
		e: _write_if($scope0_reason, 0) && open,
		g
	}) || $fg__input_fn && _patch_write($scope0_id, "xd", input.fn, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	["a1"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}& bD l`)("D l")};${((_w0) => `${_w0}<button>more</button><span> </span>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let n = 0;
	_set_scope_reason(($scope0_page ? 3 : 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	card_default({ fn: _resume_scoped(function() {
		return "f:" + input.label + n;
	}, "a0", $scope0_id) });
	_patch_child_end();
	_html(`<button>more</button>${_el_mark($scope0_id, "b")}<span>${_text_mark($scope0_id, "c", input.x, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span>`);
	_script($scope0_id, "a1");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a2", $fg__input_label && "f");
	_patch_let($scope0_id, "a3", n);
	_scope($scope0_id, {
		f: input.label,
		h: n,
		a: _existing_scope($childScope)
	}) || $fg__input_label && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 0));
}, 1);
