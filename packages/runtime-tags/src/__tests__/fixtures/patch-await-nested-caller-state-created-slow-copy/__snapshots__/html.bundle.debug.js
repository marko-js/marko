// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_2*content": "__tests__/tags/show-await.marko_2*content;D%c%;<b><!>:<!></b>",
	"__tests__/tags/show-await.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_2*content"]]], ";b%bD ;<!><!><p> </p>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $wg__input_inner = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 3), $wg__input_promise = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_inner__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.inner, (y) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", y, $wg__input_inner, $scope0_reason, 2)}:${_text_mark($scope2_id, "#text/1", input.label, $wg__input_label * 2, $scope0_reason, 3)}</b>`);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko_2_input_label#0:5/subscribe", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, {}, "__tests__/tags/show-await.marko", "2:4"), $cg__input_label && "__tests__/tags/show-await.marko_2_input_label#0:5/subscribe", $wg__input_inner || $wg__input_label);
			$wg__input_inner || $wg__input_label || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_html(`<p>${_text_mark($scope1_id, "#text/1", x, $wg__input_promise, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_inner#0:4/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_inner__closures, _scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2"), _client_guard($scope0_reason, 2) && "__tests__/tags/show-await.marko_1_input_inner#0:4/subscribe", $wg__input_promise);
		$wg__input_promise || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_label__closures,
		"ClosureScopes:input_inner/6": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_inner__closures
	}, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button class=swap>swap</button><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_q#0:7/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let q = input.inner;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(34 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: input.promise,
				inner: q,
				label: "static"
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_promise#0:6/setup");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_promise#0:6/setup", "input_promise");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_q#7/fill", q);
	_scope($scope0_id, {
		input_promise: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise,
		q: $wi__input_show && q
	}, "__tests__/template.marko", 0, {
		input_promise: ["input.promise"],
		q: "1:6"
	}) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 2));
}, 1);
