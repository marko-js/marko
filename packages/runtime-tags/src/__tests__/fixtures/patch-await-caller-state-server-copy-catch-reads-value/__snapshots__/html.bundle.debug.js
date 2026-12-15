// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_3*content": "__tests__/tags/show-await.marko_3*content",
	"__tests__/tags/show-await.marko_2*content": "__tests__/tags/show-await.marko_2*content;D ;<b> </b>",
	"__tests__/tags/show-await.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/show-await.marko_2*content",
		"__tests__/tags/show-await.marko_3*content"
	]]], ";b%bD ;<!><!><p> </p>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko_4*shell": "__tests__/tags/show-await.marko_4*shell;D ;<i> </i>"
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 0), $wg__input_promise = _write_guard($scope0_reason, 0), $cg__input_json = _client_guard($scope0_reason, 1), $wg__input_json = _write_guard($scope0_reason, 1), $wi__input_json = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_json__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = new Set();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:x", x, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope1_id, "__tests__/tags/show-await.marko_1_x#3/subscribers", "x");
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", JSON.parse(input.json).v, $wg__input_json, $scope0_reason, 1)}</b>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko_2_input_json#0:4/subscribe", $cg__input_json);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_json__closures, _scope($scope2_id, { _: $wi__input_json && _scope_with_id($scope1_id) }, "__tests__/tags/show-await.marko", "2:4"), $cg__input_json && "__tests__/tags/show-await.marko_2_input_json#0:4/subscribe", $wg__input_json);
			$wg__input_json || _resume_branch($scope2_id);
		}, void 0, (err) => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", err.name, 1, 4, 0)}</em>`);
			_if(() => {
				if (err) {
					const $scope4_id = _scope_id();
					_html(`<i>${_text_mark($scope4_id, "#text/0", x, $wg__input_promise, $scope0_reason, 0)}</i>`);
					_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "__tests__/tags/show-await.marko_4_x#1:3/subscribe", $cg__input_promise);
					_subscribe(_unfilled_if($scope0_reason, 0) && $await_content__x__closures, _scope($scope4_id, { _: _scope_with_id($scope3_id) }, "__tests__/tags/show-await.marko", "4:39"), $cg__input_promise && "__tests__/tags/show-await.marko_4_x#1:3/subscribe", $wg__input_promise);
					$wg__input_promise || _resume_branch($scope4_id);
					return 0;
				}
			}, $scope3_id, "#text/1", 1, _write_guard($scope3_reason, 0), 1, 0, 0, ["__tests__/tags/show-await.marko_4*shell"]);
			_scope($scope3_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/show-await.marko", "4:6");
		}, 0, "__tests__/tags/show-await.marko_3*content", "__tests__/tags/show-await.marko_2*content");
		_html(`<p>${_text_mark($scope1_id, "#text/1", x, $wg__input_promise, $scope0_reason, 0)}</p>`);
		_scope($scope1_id, {
			x,
			"ClosureScopes:x/6": _write_if($scope0_reason, 0) && $await_content__x__closures
		}, "__tests__/tags/show-await.marko", "1:2", { x: "1:8" });
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { "ClosureScopes:input_json/5": $wi__input_json && _unfilled_if($scope0_reason, 1) && $input_json__closures }, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	show_await_default({
		promise: p,
		json: input.json
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#6/fill", p);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
