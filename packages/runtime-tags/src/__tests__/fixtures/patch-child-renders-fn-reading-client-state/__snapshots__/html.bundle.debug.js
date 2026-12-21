// tags/card.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !;D ;<p> </p>" });
function $g() {
	return "-";
}
_resume("__tests__/tags/card.marko/fn/$g#0", $g);
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	const g = open ? input.fn : $g;
	_html(`<p>${_text_mark($scope0_id, "#text/0", g())}</p>`);
	_script($scope0_id, "__tests__/tags/card.marko/effect/g#1");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_fn+open#3", $fg__input_fn && "input_fn");
	_patch_let($scope0_id, "__tests__/tags/card.marko/fill/open#2", open);
	_scope($scope0_id, {
		input_fn: input.fn,
		open: _write_if($scope0_reason, 0) && open,
		g
	}, "__tests__/tags/card.marko", 0, {
		input_fn: ["input.fn"],
		open: "1:6",
		g: "2:8"
	}) || $fg__input_fn && _patch_write($scope0_id, "PatchMarkedWrite:input_fn", input.fn, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>more</button><span> </span>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& bD l`)("D l");
const $setup = [
	[],
	["__tests__/template.marko/effect#1"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& bD l`)("D l")};${((_w0) => `${_w0}<button>more</button><span> </span>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let n = 0;
	_set_scope_reason(($scope0_page ? 3 : 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	card_default({ fn: _resume_scoped(function() {
		return "f:" + input.label + n;
	}, "__tests__/template.marko/fn/$fn#0", $scope0_id) });
	_patch_child_end();
	_html(`<button>more</button>${_el_mark($scope0_id, "#button/1")}<span>${_text_mark($scope0_id, "#text/2", input.x, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label+n#3", $fg__input_label && "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#2", n);
	_scope($scope0_id, {
		input_label: input.label,
		n,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		n: "1:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
