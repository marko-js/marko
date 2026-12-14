// tags/counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1; D ;<button> </button>" });
var counter_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_start = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = $global().data.count + input.start;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "b1");
	$fg__input_start && _unfilled_if((2 | _updates_from($scope0_reason, 0)) << 1, 0) && _patch_write($scope0_id, "we", input.start, 1);
	$fg__input_start && _patch_let($scope0_id, "b2", count);
	_scope($scope0_id, {
		e: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.start,
		g: count
	});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&`)($walks)};${$template}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	counter_default({ start: 1 });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
