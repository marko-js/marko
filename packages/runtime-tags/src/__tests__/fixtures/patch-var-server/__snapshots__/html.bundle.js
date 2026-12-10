// tags/labeler/index.marko
const $template = "<span>fmt</span>";
const $setup$1 = [[]];
_shells({ b: "b,<span>fmt</span>" });
var labeler_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_html("<span>fmt</span>");
	return "[" + input.title + "]";
});

// template.marko
const $setup = [
	[],
	["a1"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D0${_w0}&D%c%l l`)("b")};${((_w0) => `<main>${_w0}<p><!> <!></p><button>+</button></main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	const $childScope = _peek_scope_id($scope0_id, "a", 0, $ui__input_title && 1);
	let label = labeler_default({ title: input.title });
	$ui__input_title && _var($scope0_id, "b", $childScope, "a0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "c", label, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope0_id, "d", count, 2)}</p><button>+</button>${_el_mark($scope0_id, "e")}</main>`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, {
		i: count,
		a: _existing_scope($childScope)
	});
}, 1);
