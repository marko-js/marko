// tags/outer.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/outer.marko": "__tests__/tags/outer.marko !;D ;<p> </p>" });
var outer_default = _template("__tests__/tags/outer.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let fns = { f: input.fmt };
	_html(`<p>${_text_mark($scope0_id, "#text/0", fns.f(input.label))}</p>`);
	!_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/outer.marko/setup/input_label+fns#1", $fg__input_label && "input_label");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/outer.marko/fill/fns#0", fns);
	_scope($scope0_id, {
		input_label: input.label,
		fns: _write_if($scope0_reason, 1) && fns
	}, "__tests__/tags/outer.marko", 0, {
		input_label: ["input.label"],
		fns: "1:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button> </button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& D l`)("D l");
const $setup = [
	[],
	["__tests__/template.marko/effect#1"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& D l`)("D l")};${((_w0) => `${_w0}<button> </button>`)($template$1)}`] });
function $fn(v) {
	return "f-" + v;
}
_resume("__tests__/template.marko/fn/$fn#0", $fn);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const fn = $fn;
	_set_scope_reason(_updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	outer_default({
		fmt: fn,
		label: input.label
	});
	_patch_child_end();
	let x = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/2", x)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_let($scope0_id, "__tests__/template.marko/fill/x#2", x);
	_scope($scope0_id, {
		x,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { x: "3:6" });
}, 1);
