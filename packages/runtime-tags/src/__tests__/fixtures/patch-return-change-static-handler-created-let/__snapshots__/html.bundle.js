// tags/counter-box.marko
const $template = "<span>box <!></span>";
const $walks = "Db%l";
const onChange = $onChange;
const $setup = [[]];
_shells({ b: "b !;Db%;<span>box <!></span>" });
_stateful_return("b");
function $onChange(v) {
	console.log("change", v);
}
_resume("b0", $onChange);
var counter_box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = input.start;
	_html(`<span>box ${_text_mark($scope0_id, "a", count, 2)}</span>`);
	const $return = count;
	const $valueChange = _patch_bind($scope0_id, "wU", onChange || void 0, 0, 0);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b1", count);
	_scope($scope0_id, { U: $valueChange });
	return $return;
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			counter_box_default({ start: 5 });
			_patch_child_end();
			_scope($scope1_id, { a: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a0"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
