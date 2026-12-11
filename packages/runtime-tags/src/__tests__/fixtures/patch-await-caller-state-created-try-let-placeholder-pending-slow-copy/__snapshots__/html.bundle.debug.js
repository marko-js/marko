// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_3*content": "__tests__/tags/show-await.marko_3*content",
	"__tests__/tags/show-await.marko_2*content": "__tests__/tags/show-await.marko_2*content !__tests__/tags/show-await.marko_2; D lD ;<button class=m> </button><span> </span>",
	"__tests__/tags/show-await.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/show-await.marko_2*content",
		"__tests__/tags/show-await.marko_3*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = new Set();
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			let m = x;
			_html(`<button class=m>${_text_mark($scope2_id, "#text/1", m)}</button>${_el_mark($scope2_id, "#button/0")}<span>${_text_mark($scope2_id, "#text/2", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span>`);
			_script($scope2_id, "__tests__/tags/show-await.marko_2");
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko_2_x#1:2/subscribe", $cg__input_promise);
			_filled_guard($scope0_reason, 0) && _patch_let($scope2_id, "__tests__/tags/show-await.marko_2_m#3/fill", m);
			_subscribe(_unfilled_if($scope0_reason, 0) && $await_content__x__closures, _scope($scope2_id, {
				m,
				_: $wi__input_promise && _scope_with_id($scope1_id)
			}, "__tests__/tags/show-await.marko", "2:4", { m: "3:10" }), $cg__input_promise && "__tests__/tags/show-await.marko_2_x#1:2/subscribe");
		}, void 0, (err) => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_html(_text_mark($scope3_id, "#text/0", err.message, 2, 4, 0));
			_scope($scope3_id, {}, "__tests__/tags/show-await.marko", "6:6");
		}, 0, "__tests__/tags/show-await.marko_3*content");
		$wi__input_promise && _scope($scope1_id, { "ClosureScopes:x/3": _unfilled_if($scope0_reason, 0) && $await_content__x__closures }, "__tests__/tags/show-await.marko", "1:2");
	}, 1, 0, 1, 0, $scope0_reason, 0);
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
		["__tests__/template.marko_2_p#0:7/subscribe"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $p__closures = new Set();
	const $input_show__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(2);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				show_await_default({ promise: p });
				_patch_child_end();
				_subscribe($p__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "6:4"), "__tests__/template.marko_2_p#0:7/subscribe", 0);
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
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#7/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#8/fill", resolve);
	_scope($scope0_id, {
		p: $wi__input_show && p,
		resolve,
		"ClosureScopes:p/10": $p__closures,
		"ClosureScopes:input_show/9": $wi__input_show && _unfilled_if($scope0_reason, 1) && $input_show__closures
	}, "__tests__/template.marko", 0, {
		p: "1:6",
		resolve: "2:6"
	});
}, 1);
