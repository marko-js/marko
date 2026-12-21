// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko/shell#3"]]];
_shells({
	"__tests__/tags/show-await.marko/content#2": "__tests__/tags/show-await.marko/content#2",
	"__tests__/tags/show-await.marko/shell#5": "__tests__/tags/show-await.marko/shell#5;D ;<b> </b>",
	"__tests__/tags/show-await.marko/shell#4": [[[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko/shell#5"]]], ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko/shell#3": [[[[
		"PatchTryBody:#text/1",
		"__tests__/tags/show-await.marko/shell#4",
		"__tests__/tags/show-await.marko/content#2"
	]]], ";D l%;<p> </p><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 1), $cg__input_promise = _client_guard($scope0_reason, 1), $wi__input_promise__OR__input_other = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_other__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = new Set();
		_html(`<p>${_text_mark($scope1_id, "#text/0", x, $wg__input_promise, $scope0_reason, 1)}</p>`);
		_try($scope1_id, "#text/1", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.other, (y) => {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", x, $wg__input_promise, $scope0_reason, 1)}</b>`);
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "__tests__/tags/show-await.marko/subscribe/x#1", $cg__input_promise);
				_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__x__closures, _scope($scope3_id, {}, "__tests__/tags/show-await.marko", "4:6"), $cg__input_promise && "__tests__/tags/show-await.marko/subscribe/x#1", $wg__input_promise);
				$wg__input_promise || _resume_branch($scope3_id);
			}, 1, 0, 1, $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko/subscribe/input_other#0", 1);
			$wi__input_promise__OR__input_other && _subscribe(_unfilled_if($scope0_reason, 2) && $input_other__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/show-await.marko", "3:4"), _client_guard($scope0_reason, 2) && "__tests__/tags/show-await.marko/subscribe/input_other#0", 0);
			$wi__input_promise__OR__input_other && _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html("<span>caught</span>");
		}, 0, "__tests__/tags/show-await.marko/content#2", "__tests__/tags/show-await.marko/shell#4");
		_scope($scope1_id, { "ClosureScopes:x/6": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $await_content__x__closures }, "__tests__/tags/show-await.marko", "1:2");
	}, 1, 0, 1, $scope0_reason, 1);
	_scope($scope0_id, { "ClosureScopes:input_other/5": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_other__closures }, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	show_await_default({
		promise: p,
		other: input.other
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/p#1", p);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
