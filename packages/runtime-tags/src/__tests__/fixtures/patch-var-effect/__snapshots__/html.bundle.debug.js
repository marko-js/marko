// tags/labeler/index.marko
const $template$1 = "<span>fmt</span>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/labeler/index.marko": "^__tests__/tags/labeler/index.marko,<span>fmt</span>" });
var labeler_default = _template("__tests__/tags/labeler/index.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>fmt</span>");
	const $return = "[" + input.title + "]";
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<button> </button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D0${_w0}& D m`)("b");
const $setup = [
	[],
	["__tests__/template.marko/effect#1"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D0${_w0}& D m`)("b")};${((_w0) => `<main>${_w0}<button> </button></main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, $ui__input_title && 1);
	let label = labeler_default({ title: input.title });
	$ui__input_title && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/label#0");
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "#text/3", count)}</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_script($scope0_id, "__tests__/template.marko/effect/label#2", 1, $fg__input_title);
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#3", count);
	_scope($scope0_id, {
		count,
		label,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		label: "3:12"
	}) || $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:label", label, !_server_guard($scope0_reason, 0));
}, 1);
