// tags/gm/index.marko
const $template = "<p> </p>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<p> </p>" });
var gm_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_v = _updates_from($scope0_reason, 0), $ui__input_v = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	const z = input.v + $global$2.flag;
	_html(`<p>${_text_mark($scope0_id, "a", z + $global$2.mark, 1, (2 | $uf__input_v) << 1, 0)}</p>`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 0));
	_fill_global_subscribe("b1", $scope0_id, _client_guard((2 | $uf__input_v) << 1, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_v) << 1, 0) && _patch_write($scope0_id, "wd", input.v, 1);
	_filled_guard((2 | $uf__input_v) << 1, 0) && _unfilled_if((2 | $uf__input_v) << 1, 0) && _patch_write($scope0_id, "wf", z, 1);
	_scope($scope0_id, {
		d: ($ui__input_v || _unfilled_if()) && input.v,
		f: ($ui__input_v || _unfilled_if()) && z
	});
});

// template.marko
const $setup = [
	[],
	["a1"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D/${_w0}& D m`)("D l")};${((_w0) => `<main>${_w0}<button> </button></main>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let count = 0;
	_html("<main>");
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	gm_default({ v: $global$1.brand });
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "c", count)}</button>${_el_mark($scope0_id, "b")}</main>`);
	_fill_global_subscribe("a0", $scope0_id);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, {
		d: count,
		a: _existing_scope($childScope)
	});
}, 1);
