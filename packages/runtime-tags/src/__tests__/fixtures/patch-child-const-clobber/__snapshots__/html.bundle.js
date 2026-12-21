// tags/card/index.marko
const $template = "<section><h2> </h2><p> </p></section>";
const $walks = " E lD m";
const $setup$1 = [[]];
_shells({ b: "b; E lD ;<section><h2> </h2><p> </p></section>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section${_attr_class(input.klass, $scope0_id, "a", $scope0_reason, 0)}><h2>${_text_mark($scope0_id, "b", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h2><p>${_text_mark($scope0_id, "c", input.note, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p></section>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D/${_w0}& l`)($walks)};${((_w0) => `<main>${_w0}<button>+</button></main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let note = input.note;
	_html("<main>");
	_set_scope_reason(32);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	card_default({
		title: "fixed",
		klass: "c",
		note
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", note);
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
