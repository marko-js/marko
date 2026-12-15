// tags/counter.marko
const $template$1 = "<p>Global <!> Input <!></p><a href=/next>Next</a>";
const $walks$1 = "Db%c%l b";
const $setup$1 = [[], ["__tests__/tags/counter.marko_0"]];
_shells({ "__tests__/tags/counter.marko": "__tests__/tags/counter.marko !__tests__/tags/counter.marko_0;Db%c%l ;<p>Global <!> Input <!></p><a href=/next>Next</a>" });
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	let fromGlobal = $global$2.data.count;
	let fromInput = input.value;
	_html(`<p>Global ${_text_mark($scope0_id, "#text/0", fromGlobal, 2)} Input ${_text_mark($scope0_id, "#text/1", fromInput, 2)}</p><a href=/next>Next</a>${_el_mark($scope0_id, "#a/2")}`);
	_fill_global_subscribe("__tests__/tags/counter.marko_0_$global_data#5", $scope0_id);
	_script($scope0_id, "__tests__/tags/counter.marko_0");
	_patch_let($scope0_id, "__tests__/tags/counter.marko_0_fromGlobal#6/fill", fromGlobal, 1);
	_patch_let($scope0_id, "__tests__/tags/counter.marko_0_fromInput#8/fill", fromInput, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		fromGlobal,
		fromInput
	}, "__tests__/tags/counter.marko", 0, {
		fromGlobal: "1:8",
		fromInput: "2:8"
	});
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	counter_default({ value: $global$1.data.count });
	_patch_child_end();
	_fill_global_subscribe("__tests__/template.marko_0_$global_data#4", $scope0_id);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
