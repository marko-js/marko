// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_4*content": "__tests__/tags/show-await.marko_4*content;D ;<em> </em>",
	"__tests__/tags/show-await.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko_1*content": [[[[
		"PatchTryBody:#text/2",
		"__tests__/tags/show-await.marko_2*content",
		"",
		"__tests__/tags/show-await.marko_3*content"
	]]], ";D%c%l%;<p><!>:<!></p><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_inner = _write_if($scope0_reason, 3), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_inner__closures = new Set();
	const $input_label__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 2)}:${_text_mark($scope1_id, "#text/1", x, $wg__input_promise * 2, $scope0_reason, 1)}</p>`);
		_try($scope1_id, "#text/2", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.inner, (y) => {
				const $scope4_id = _scope_id();
				_html(`<em>${_text_mark($scope4_id, "#text/0", y, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</em>`);
				_scope($scope4_id, {}, "__tests__/tags/show-await.marko", "5:6");
			}, 1, 0, 1, 0, $scope0_reason, 3);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko_2_input_inner#0:5/subscribe", 1);
			$wi__input_inner && _subscribe(_unfilled_if($scope0_reason, 3) && $input_inner__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/show-await.marko", "3:4"), _client_guard($scope0_reason, 3) && "__tests__/tags/show-await.marko_2_input_inner#0:5/subscribe", 0);
			$wi__input_inner && _resume_branch($scope2_id);
		}, () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html("<i>inner loading</i>");
		}, void 0, "__tests__/tags/show-await.marko_3*content");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2"), $cg__input_label && "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe", $wg__input_promise || $wg__input_label);
		$wg__input_promise || $wg__input_label || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		"ClosureScopes:input_inner/7": $wi__input_inner && _unfilled_if($scope0_reason, 3) && $input_inner__closures,
		"ClosureScopes:input_label/6": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures
	}, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=open>pend</button><button class=settle>settle</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b b/${_w0}&b`)("b%c")};${((_w0) => `<button class=open>pend</button><button class=settle>settle</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = Promise.resolve(0);
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_set_scope_reason(8 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 5 | _updates_from($scope0_reason, 2) << 7));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 0);
	show_await_default({
		promise: p,
		label: input.label,
		inner: input.inner
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_p#7/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#8/fill", resolve);
	_scope($scope0_id, {
		resolve,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { resolve: "2:6" });
}, 1);
