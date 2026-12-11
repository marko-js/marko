// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_1*content": "__tests__/tags/show-await.marko_1*content;D ;<b> </b>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.promise, (y) => {
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "#text/0", y, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
		_scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2");
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_4*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D l%;<p> </p><!><!>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:8/subscribe"]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	"__tests__/template.marko_3*shell": [[
		["__tests__/template.marko_3_q#0:9/subscribe"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $q__closures = new Set();
	const $input_show__closures = new Set();
	const $p__closures = new Set();
	let p = input.promise;
	let q = input.inner;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", x)}</p>`);
			_if(() => {
				if (input.show) {
					const $scope3_id = _scope_id();
					_set_scope_reason(2);
					const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
					show_await_default({ promise: q });
					_patch_child_end();
					_subscribe($q__closures, _scope($scope3_id, {
						_: _scope_with_id($scope2_id),
						"#childScope/0": _existing_scope($childScope)
					}, "__tests__/template.marko", "9:6"), "__tests__/template.marko_3_q#0:9/subscribe", 0);
					_resume_branch($scope3_id);
					return 0;
				}
			}, $scope2_id, "#text/1", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_show#0:7/subscribe", $cg__input_show);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _scope($scope2_id, {}, "__tests__/template.marko", "7:4"), $cg__input_show && "__tests__/template.marko_2_input_show#0:7/subscribe");
		}, 1, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), "__tests__/template.marko_1_p#0:8/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko_4*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_q#9/fill", q);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#10/fill", resolve);
	_scope($scope0_id, {
		q: $wi__input_show && q,
		resolve,
		"ClosureScopes:q/13": $q__closures,
		"ClosureScopes:input_show/11": $wi__input_show && _unfilled_if($scope0_reason, 2) && $input_show__closures,
		"ClosureScopes:p/12": $p__closures
	}, "__tests__/template.marko", 0, {
		q: "2:6",
		resolve: "3:6"
	});
}, 1);
