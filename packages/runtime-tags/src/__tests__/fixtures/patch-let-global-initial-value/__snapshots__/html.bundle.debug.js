// tags/counter.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $setup$1 = [[], ["__tests__/tags/counter.marko/effect#0"]];
_shells({ "__tests__/tags/counter.marko": "__tests__/tags/counter.marko !__tests__/tags/counter.marko/effect#0; D ;<button> </button>" });
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_start = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let count = $global$1.data.count + input.start;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_fill_global_subscribe("__tests__/tags/counter.marko/global/$global_data#1", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "__tests__/tags/counter.marko/effect#0");
	$fg__input_start && _unfilled_if((2 | _updates_from($scope0_reason, 0)) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input_start", input.start, 1);
	$fg__input_start && _patch_let($scope0_id, "__tests__/tags/counter.marko/fill/count#2", count);
	_scope($scope0_id, {
		input_start: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.start,
		count
	}, "__tests__/tags/counter.marko", 0, {
		input_start: ["input.start"],
		count: "1:6"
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
	_scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	counter_default({ start: 1 });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
