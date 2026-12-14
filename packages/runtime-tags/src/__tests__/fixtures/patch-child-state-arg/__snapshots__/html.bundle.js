// tags/arg-badge/index.marko
const $template = "<p>Value <!></p>";
const $walks = "Db%l";
const $setup$1 = [[]];
_shells({ b: "b;Db%;<p>Value <!></p>" });
var arg_badge_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>Value ${_text_mark($scope0_id, "a", input.value, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `E l/${_w0}& l`)($walks)};${((_w0) => `<main><h1> </h1>${_w0}<button>+</button></main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	arg_badge_default({ value: count });
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, {
		g: count,
		b: _existing_scope($childScope)
	});
}, 1);
