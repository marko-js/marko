// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_4*content": "__tests__/tags/show-await.marko_4*content;D ;<b> </b>",
	"__tests__/tags/show-await.marko_3*content": "__tests__/tags/show-await.marko_3*content",
	"__tests__/tags/show-await.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko_1*content": [[[[
		"PatchTryBody:#text/2",
		"__tests__/tags/show-await.marko_2*content",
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
				_html(`<b>${_text_mark($scope4_id, "#text/0", y, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</b>`);
				_scope($scope4_id, {}, "__tests__/tags/show-await.marko", "4:6");
			}, 1, 0, 1, 0, $scope0_reason, 3);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko_2_input_inner#0:5/subscribe", 1);
			$wi__input_inner && _subscribe(_unfilled_if($scope0_reason, 3) && $input_inner__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/show-await.marko", "3:4"), _client_guard($scope0_reason, 3) && "__tests__/tags/show-await.marko_2_input_inner#0:5/subscribe", 0);
			$wi__input_inner && _resume_branch($scope2_id);
		}, void 0, (err) => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html("<i>caught</i>");
		}, 0, "__tests__/tags/show-await.marko_3*content");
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
		["__tests__/template.marko_2_p#0:9/subscribe", "__tests__/template.marko_2_q#0:10/subscribe"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 2), $ui__input_label = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $p__closures = new Set();
	const $q__closures = new Set();
	const $input_show__closures = new Set();
	let p = input.promise;
	let q = input.inner;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(142 | _updates_from($scope0_reason, 3) << 5);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				show_await_default({
					promise: p,
					inner: q,
					label: input.label
				});
				_patch_child_end();
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:8/subscribe", $cg__input_label);
				_subscribe($q__closures, _subscribe($p__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "7:4"), $cg__input_label && "__tests__/template.marko_2_input_label#0:8/subscribe", 0), "__tests__/template.marko_2_p#0:9/subscribe", 0), "__tests__/template.marko_2_q#0:10/subscribe", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_show#0:7/subscribe", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), $cg__input_show && "__tests__/template.marko_1_input_show#0:7/subscribe", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#9/fill", p);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_q#10/fill", q);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#11/fill", resolve);
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || $ui__input_label) && input.label,
		p: $wi__input_show && p,
		q: $wi__input_show && q,
		resolve,
		"ClosureScopes:input_label/13": _write_if($scope0_reason, 3) && ($ui__input_label || $ui__input_show) && $input_label__closures,
		"ClosureScopes:p/14": $p__closures,
		"ClosureScopes:q/15": $q__closures,
		"ClosureScopes:input_show/12": $wi__input_show && $ui__input_show && $input_show__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		p: "1:6",
		q: "2:6",
		resolve: "3:6"
	}) || _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#8/subscribers", "input_label");
}, 1);
