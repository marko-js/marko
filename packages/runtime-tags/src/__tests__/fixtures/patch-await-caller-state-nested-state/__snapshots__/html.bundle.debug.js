// tags/shows.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/shows.marko_1*content"]]];
_shells({
	"__tests__/tags/shows.marko_2*content": "__tests__/tags/shows.marko_2*content;D%c%c%;<b><!> <!> <!></b>",
	"__tests__/tags/shows.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/shows.marko_2*content"], "__tests__/tags/shows.marko_1_p#0:5/subscribe"]], ";b%;<!><!><!>"],
	"__tests__/tags/shows.marko": [$setup$1, ";b%;<!><!><!>"]
});
var shows_default = _template("__tests__/tags/shows.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_promise = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $p__closures = new Set();
	let p = Promise.resolve("x");
	_await($scope0_id, "#text/0", input.promise, (v) => {
		const $scope1_id = _scope_id();
		const $await_content__v__closures = new Set();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", v, _write_guard($scope0_reason, 1), $scope0_reason, 1)} ${_text_mark($scope2_id, "#text/1", x, 2)} ${_text_mark($scope2_id, "#text/2", input.label, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}</b>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/shows.marko_2_input_label#0:4/subscribe", $cg__input_label);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/tags/shows.marko_2_v#1:2/subscribe", $cg__input_promise);
			_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__v__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {}, "__tests__/tags/shows.marko", "3:4"), $cg__input_label && "__tests__/tags/shows.marko_2_input_label#0:4/subscribe"), $cg__input_promise && "__tests__/tags/shows.marko_2_v#1:2/subscribe");
		}, 1, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { "ClosureScopes:v/8": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $await_content__v__closures }, "__tests__/tags/shows.marko", "2:2"), "__tests__/tags/shows.marko_1_p#0:5/subscribe", 0);
		_resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_patch_let($scope0_id, "__tests__/tags/shows.marko_0_p#5/fill", p);
	_scope($scope0_id, {
		"ClosureScopes:input_label/6": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures,
		"ClosureScopes:p/7": $p__closures
	}, "__tests__/tags/shows.marko", 0);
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
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let q = resolveAfter(1, 1);
	_set_scope_reason(14 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	shows_default({
		promise: q,
		label: input.label
	});
	_patch_child_end();
	_patch_let($scope0_id, "__tests__/template.marko_0_q#4/fill", q);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
