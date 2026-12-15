// tags/counter.marko
const $template = "<p>Global <!> Input <!></p><a href=/next>Next</a>";
const $walks = "Db%c%l b";
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1;Db%c%l ;<p>Global <!> Input <!></p><a href=/next>Next</a>" });
var counter_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let fromGlobal = $global().data.count;
	let fromInput = input.value;
	_html(`<p>Global ${_text_mark($scope0_id, "a", fromGlobal, 2)} Input ${_text_mark($scope0_id, "b", fromInput, 2)}</p><a href=/next>Next</a>${_el_mark($scope0_id, "c")}`);
	_fill_global_subscribe("b0", $scope0_id);
	_script($scope0_id, "b1");
	_patch_let($scope0_id, "b2", fromGlobal, 1);
	_patch_let($scope0_id, "b3", fromInput, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		g: fromGlobal,
		i: fromInput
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
	const $global$1 = $global();
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	counter_default({ value: $global$1.data.count });
	_patch_child_end();
	_fill_global_subscribe("a0", $scope0_id);
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
