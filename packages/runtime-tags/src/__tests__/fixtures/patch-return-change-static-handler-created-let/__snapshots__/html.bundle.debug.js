// tags/counter-box.marko
const $template$1 = "<span>box <!></span>";
const $walks$1 = "Db%l";
const onChange = $onChange;
const $setup$1 = [[]];
_shells({ "__tests__/tags/counter-box.marko": "^__tests__/tags/counter-box.marko !;Db%;<span>box <!></span>" });
_stateful_return("__tests__/tags/counter-box.marko");
function $onChange(v) {
	console.log("change", v);
}
_resume("__tests__/tags/counter-box.marko/fn/$onChange#0", $onChange);
var counter_box_default = _template("__tests__/tags/counter-box.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = input.start;
	_html(`<span>box ${_text_mark($scope0_id, "#text/0", count, 2)}</span>`);
	const $return = count;
	const $valueChange = _patch_bind($scope0_id, "PatchWrite:#TagVariableChange", onChange || void 0, 0, 0);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/counter-box.marko/fill/count#1", count);
	_scope($scope0_id, { "#TagVariableChange": $valueChange }, "__tests__/tags/counter-box.marko", 0);
	return $return;
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			counter_box_default({ start: 5 });
			_patch_child_end();
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
