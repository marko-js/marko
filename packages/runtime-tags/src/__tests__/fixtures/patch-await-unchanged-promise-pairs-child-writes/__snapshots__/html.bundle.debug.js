// tags/shows-values.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/shows-values.marko_2*content": "__tests__/tags/shows-values.marko_2*content;D%c%;<span><!> <!></span>",
	"__tests__/tags/shows-values.marko": "__tests__/tags/shows-values.marko;b%;<!><!><!>",
	"__tests__/tags/shows-values.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/tags/shows-values.marko_2*content"]]], ";b%;<!><!><!>"]
});
var shows_values_default = _template("__tests__/tags/shows-values.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 2), $cg__input_promise = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id(), $ui__input_promise = _unfilled_if($scope0_reason, 1);
		$input_label__closures ||= new Set();
		_await($scope1_id, "#text/0", input.promise, (value) => {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "#text/0", value + i, $wg__input_promise, $scope0_reason, 1)} ${_text_mark($scope2_id, "#text/1", input.label, $wg__input_label * 2, $scope0_reason, 2)}</span>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/shows-values.marko_2_input_label#0:4/subscribe", $cg__input_label);
			$cg__input_promise && _patch_render($scope2_id, "__tests__/tags/shows-values.marko_2_i#1:2_value#3/setup");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {}, "__tests__/tags/shows-values.marko", "2:4"), $cg__input_label && "__tests__/tags/shows-values.marko_2_input_label#0:4/subscribe", $wg__input_promise || $wg__input_label);
			$wg__input_promise || $wg__input_label || _resume_branch($scope2_id);
		}, 1, 0, 0, 0, $scope0_reason, 1);
		$ui__input_promise && _patch_write($scope1_id, "PatchWrite:i", i, 1);
		$cg__input_promise && _patch_render($scope1_id, "__tests__/tags/shows-values.marko_1_input_promise#0:3/setup");
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			i: $ui__input_promise && i,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/shows-values.marko", "1:2", { i: "1:6" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/shows-values.marko_1*shell", 0, 0);
	_scope($scope0_id, { "ClosureScopes:input_label/6": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures }, "__tests__/tags/shows-values.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	shows_values_default({
		promise: resolveAfter(1, 1),
		label: input.label
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
