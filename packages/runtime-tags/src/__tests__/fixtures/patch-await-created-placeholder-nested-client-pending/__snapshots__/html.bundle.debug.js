// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_2*content": "__tests__/tags/show-await.marko_2*content __tests__/tags/show-await.marko_2_n#1:5/subscribe!__tests__/tags/show-await.marko_2; D%c%;<button class=inc><!>:<!></button>",
	"__tests__/tags/show-await.marko_1*content": [[[["PatchAwaitBody:#text/2", "__tests__/tags/show-await.marko_2*content"]]], ";D l b%;<p> </p><output></output><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $input_inner__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__n__closures = new Set();
		let n = 1;
		_html(`<p>${_text_mark($scope1_id, "#text/0", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><output></output>${_el_mark($scope1_id, "#output/1")}`);
		_await($scope1_id, "#text/2", input.inner, (y) => {
			const $scope2_id = _scope_id();
			_html(`<button class=inc>${_text_mark($scope2_id, "#text/1", y, _write_guard($scope0_reason, 1), $scope0_reason, 1)}:${_text_mark($scope2_id, "#text/2", n, 2)}</button>${_el_mark($scope2_id, "#button/0")}`);
			_script($scope2_id, "__tests__/tags/show-await.marko_2");
			_subscribe($await_content__n__closures, _scope($scope2_id, {}, "__tests__/tags/show-await.marko", "5:4"), "__tests__/tags/show-await.marko_2_n#1:5/subscribe");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_inner#0:4/subscribe", 1);
		_patch_let($scope1_id, "__tests__/tags/show-await.marko_1_n#5/fill", n);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_inner__closures, _scope($scope1_id, {
			n,
			"ClosureScopes:n/6": $await_content__n__closures
		}, "__tests__/tags/show-await.marko", "1:2", { n: "2:8" }), _client_guard($scope0_reason, 1) && "__tests__/tags/show-await.marko_1_input_inner#0:4/subscribe");
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { "ClosureScopes:input_inner/5": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_inner__closures }, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_3*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	"__tests__/template.marko_2*shell": [[
		["__tests__/template.marko_2_inner#0:8/subscribe"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_promise = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_promise__closures = new Set();
	const $inner__closures = new Set();
	const $input_show__closures = new Set();
	let inner = input.inner;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(8 | _updates_from($scope0_reason, 2) << 1);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				show_await_default({
					promise: input.promise,
					inner
				});
				_patch_child_end();
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_promise#0:7/subscribe", $cg__input_promise);
				_subscribe($inner__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "6:4"), $cg__input_promise && "__tests__/template.marko_2_input_promise#0:7/subscribe", 0), "__tests__/template.marko_2_inner#0:8/subscribe", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_show#0:6/subscribe", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2"), $cg__input_show && "__tests__/template.marko_1_input_show#0:6/subscribe", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_inner#8/fill", inner);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#9/fill", resolve);
	_scope($scope0_id, {
		input_promise: $wi__input_show && ($ui__input_show || $ui__input_promise) && input.promise,
		inner: $wi__input_show && inner,
		resolve,
		"ClosureScopes:input_promise/11": _write_if($scope0_reason, 2) && ($ui__input_promise || $ui__input_show) && $input_promise__closures,
		"ClosureScopes:inner/12": $inner__closures,
		"ClosureScopes:input_show/10": $wi__input_show && $ui__input_show && $input_show__closures
	}, "__tests__/template.marko", 0, {
		input_promise: ["input.promise"],
		inner: "1:6",
		resolve: "2:6"
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_promise#7/subscribers", "input_promise");
}, 1);
