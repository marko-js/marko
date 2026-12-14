// tags/shows-sum.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/shows-sum.marko_2*content": "__tests__/tags/shows-sum.marko_2*content;D%c%;<span><!> <!></span>",
	"__tests__/tags/shows-sum.marko": "__tests__/tags/shows-sum.marko;b%;<!><!><!>",
	"__tests__/tags/shows-sum.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/tags/shows-sum.marko_2*content"]]], ";b%;<!><!><!>"]
});
var shows_sum_default = _template("__tests__/tags/shows-sum.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 1), $wg__input_a__OR__input_b = _write_guard($scope0_reason, 0), $wg__input_a = _write_guard($scope0_reason, 1), $ui__input_a__OR__input_b2 = _unfilled_if($scope0_reason, 0), $ui__input_a = _unfilled_if($scope0_reason, 1), $wi__input_a = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_a__closures;
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id(), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 0);
		$input_a__closures ||= new Set();
		_await($scope1_id, "#text/0", resolveAfter(input.a + input.b, 1), (sum) => {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "#text/0", sum + i, $wg__input_a__OR__input_b, $scope0_reason, 0)} ${_text_mark($scope2_id, "#text/1", input.a, $wg__input_a * 2, $scope0_reason, 1)}</span>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/tags/shows-sum.marko_2_input_a#0:3/subscribe", $cg__input_a);
			_patch_render($scope2_id, "__tests__/tags/shows-sum.marko_2_i#1:3_sum#3/setup", 0, $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_a__closures, _scope($scope2_id, {}, "__tests__/tags/shows-sum.marko", "3:4"), $cg__input_a && "__tests__/tags/shows-sum.marko_2_input_a#0:3/subscribe", $wg__input_a__OR__input_b || $wg__input_a);
			$wg__input_a__OR__input_b || $wg__input_a || _resume_branch($scope2_id);
		}, 1, 0, 0, 0, $scope0_reason, 0);
		$ui__input_a__OR__input_b && _patch_write($scope1_id, "PatchWrite:i", i, 1);
		_patch_render($scope1_id, "__tests__/tags/shows-sum.marko_1_input_a#0:3_input_b#0:4/setup", ((_filled_guard($scope0_reason, 1) ? " ^input_a" : "") + (_filled_guard($scope0_reason, 2) ? " ^input_b" : "")).slice(1), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			i: $ui__input_a__OR__input_b && i,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/shows-sum.marko", "2:2", { i: "2:6" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/shows-sum.marko_1*shell", 0, 0);
	_scope($scope0_id, {
		input_a: _write_if($scope0_reason, 2) && ($ui__input_a__OR__input_b2 || $ui__input_a) && input.a,
		input_b: $wi__input_a && $ui__input_a__OR__input_b2 && input.b,
		"ClosureScopes:input_a/5": $wi__input_a && $ui__input_a__OR__input_b2 && $input_a__closures
	}, "__tests__/tags/shows-sum.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"]
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && $ui__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D l/${_w0}&b`)("b%c")};${((_w0) => `<p> </p>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	shows_sum_default({
		a: 1,
		b: 2
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
