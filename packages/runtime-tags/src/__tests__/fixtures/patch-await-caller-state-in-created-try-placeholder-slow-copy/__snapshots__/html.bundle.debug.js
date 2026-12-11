// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_1*content": "__tests__/tags/show-await.marko_1*content;D%c%;<p><!>:<!></p>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_kind = _client_guard($scope0_reason, 1), $wg__input_promise = _write_guard($scope0_reason, 0), $wg__input_kind = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_kind__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.kind, $wg__input_kind, $scope0_reason, 1)}:${_text_mark($scope1_id, "#text/1", x, $wg__input_promise * 2, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_kind#0:4/subscribe", $cg__input_kind);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_kind__closures, _scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2"), $cg__input_kind && "__tests__/tags/show-await.marko_1_input_kind#0:4/subscribe", $wg__input_promise || $wg__input_kind);
		$wg__input_promise || $wg__input_kind || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { "ClosureScopes:input_kind/5": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_kind__closures }, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": [[
		["__tests__/template.marko_2_p#0:7/subscribe"],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<b> </b>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button class=swap>swap</button><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"",
		"__tests__/template.marko_3*content"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $ui__input_label = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $p__closures = new Set();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 2)}</b>`);
				_set_scope_reason(2);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/1", 0);
				show_await_default({
					promise: p,
					kind: "static"
				});
				_patch_child_end();
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:6/subscribe", $cg__input_label);
				_subscribe($p__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"#childScope/1": _existing_scope($childScope)
				}, "__tests__/template.marko", "4:4"), $cg__input_label && "__tests__/template.marko_2_input_label#0:6/subscribe", $wg__input_label), "__tests__/template.marko_2_p#0:7/subscribe", $wg__input_label);
				$wg__input_label || _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html("<em>loading</em>");
			}, void 0, "__tests__/template.marko_3*content");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#7/fill", p);
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || $ui__input_label) && input.label,
		p: $wi__input_show && p,
		"ClosureScopes:input_label/8": _write_if($scope0_reason, 2) && ($ui__input_label || $ui__input_show) && $input_label__closures,
		"ClosureScopes:p/9": $p__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		p: "1:6"
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#6/subscribers", "input_label");
}, 1);
