// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_7*content": "__tests__/tags/show-await.marko_7*content;D ;<u> </u>",
	"__tests__/tags/show-await.marko_6*content": "__tests__/tags/show-await.marko_6*content",
	"__tests__/tags/show-await.marko_5*content": "__tests__/tags/show-await.marko_5*content;D ;<b> </b>",
	"__tests__/tags/show-await.marko_4*content": "__tests__/tags/show-await.marko_4*content",
	"__tests__/tags/show-await.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_7*content"]]], ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_5*content"]]], ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko_1*content": [[[[
		"PatchTryBody:#text/1",
		"__tests__/tags/show-await.marko_2*content",
		"__tests__/tags/show-await.marko_4*content"
	], [
		"PatchTryBody:#text/2",
		"__tests__/tags/show-await.marko_3*content",
		"__tests__/tags/show-await.marko_6*content"
	]]], ";D l%b%;<p> </p><!><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_gone = _write_if($scope0_reason, 2), $wi__input_inner = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_gone__closures = new Set();
	const $input_inner__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", x, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
		_try($scope1_id, "#text/1", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.gone, (y) => {
				const $scope5_id = _scope_id();
				_html(`<b>${_text_mark($scope5_id, "#text/0", y, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</b>`);
				_scope($scope5_id, {}, "__tests__/tags/show-await.marko", "4:6");
			}, 1, 0, 1, 0, $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko_2_input_gone#0:4/subscribe", 1);
			$wi__input_gone && _subscribe(_unfilled_if($scope0_reason, 2) && $input_gone__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/show-await.marko", "3:4"), _client_guard($scope0_reason, 2) && "__tests__/tags/show-await.marko_2_input_gone#0:4/subscribe", 0);
			$wi__input_gone && _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html("<i>caught</i>");
		}, 0, "__tests__/tags/show-await.marko_4*content");
		_try($scope1_id, "#text/2", () => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "#text/0", input.inner, (z) => {
				const $scope7_id = _scope_id();
				_html(`<u>${_text_mark($scope7_id, "#text/0", z, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</u>`);
				_scope($scope7_id, {}, "__tests__/tags/show-await.marko", "12:6");
			}, 1, 0, 1, 0, $scope0_reason, 3);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "__tests__/tags/show-await.marko_3_input_inner#0:5/subscribe", 1);
			$wi__input_inner && _subscribe(_unfilled_if($scope0_reason, 3) && $input_inner__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/show-await.marko", "11:4"), _client_guard($scope0_reason, 3) && "__tests__/tags/show-await.marko_3_input_inner#0:5/subscribe", 0);
			$wi__input_inner && _resume_branch($scope3_id);
		}, void 0, () => {
			_scope_reason();
			const $scope6_id = _scope_id();
			_html("<em>caught too</em>");
		}, 0, "__tests__/tags/show-await.marko_6*content");
		_scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2");
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		"ClosureScopes:input_gone/6": $wi__input_gone && _unfilled_if($scope0_reason, 2) && $input_gone__closures,
		"ClosureScopes:input_inner/7": $wi__input_inner && _unfilled_if($scope0_reason, 3) && $input_inner__closures
	}, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_p#0:8/setup", "__tests__/template.marko_1_q#0:9/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_inner = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let q = input.inner;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(142 | _updates_from($scope0_reason, 1) << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: p,
				gone: input.inner,
				inner: q
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_inner#0:6/setup");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_inner && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko_1_input_inner#0:6/setup", "input_inner");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	$fg__input_inner && _patch_let($scope0_id, "__tests__/template.marko_0_q#9/fill", q);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#10/fill", resolve);
	_scope($scope0_id, {
		input_inner: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.inner,
		p: $wi__input_show && p,
		q: $wi__input_show && q,
		resolve
	}, "__tests__/template.marko", 0, {
		input_inner: ["input.inner"],
		p: "1:6",
		q: "2:6",
		resolve: "3:6"
	}) || $fg__input_inner && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !_server_guard($scope0_reason, 1));
}, 1);
