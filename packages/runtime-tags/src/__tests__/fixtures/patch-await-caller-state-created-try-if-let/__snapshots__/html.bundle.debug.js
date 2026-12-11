// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_4*content": "__tests__/tags/show-await.marko_4*content",
	"__tests__/tags/show-await.marko_2*content": "__tests__/tags/show-await.marko_2*content;b%;<!><!><!>",
	"__tests__/tags/show-await.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/show-await.marko_2*content",
		"__tests__/tags/show-await.marko_4*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko_3*shell": "__tests__/tags/show-await.marko_3*shell !__tests__/tags/show-await.marko_3; D ;<button class=m> </button>"
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 1), $cg__input_flag = _client_guard($scope0_reason, 2), $wg__input_flag = _write_guard($scope0_reason, 2), $wi__input_promise__OR__input_flag = _write_if($scope0_reason, 0), $wi__input_flag = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_flag__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id(), $ui__input_flag = _unfilled_if($scope0_reason, 2), $ui__input_promise = _unfilled_if($scope0_reason, 1);
		const $await_content__x__closures = new Set();
		_filled_guard($scope0_reason, 1) && $ui__input_flag && _patch_write($scope1_id, "PatchMarkedWrite:x", x, !_server_guard($scope0_reason, 1)) && $cg__input_flag && _patch_subscribers($scope1_id, "__tests__/tags/show-await.marko_1_x#2/subscribers", "x");
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {
				if (input.flag) {
					const $scope3_id = _scope_id();
					let m = x;
					_html(`<button class=m>${_text_mark($scope3_id, "#text/1", m)}</button>${_el_mark($scope3_id, "#button/0")}`);
					_script($scope3_id, "__tests__/tags/show-await.marko_3");
					_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "__tests__/tags/show-await.marko_3_x#1:2/subscribe", $cg__input_promise);
					_filled_guard($scope0_reason, 1) && _patch_let($scope3_id, "__tests__/tags/show-await.marko_3_m#2/fill", m);
					_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__x__closures, _scope($scope3_id, {
						m,
						_: $wi__input_promise__OR__input_flag && _scope_with_id($scope2_id)
					}, "__tests__/tags/show-await.marko", "3:6", { m: "4:12" }), $cg__input_promise && "__tests__/tags/show-await.marko_3_x#1:2/subscribe");
					return 0;
				}
			}, $scope2_id, "#text/0", 1, $wg__input_flag, 1, 0, 0, ["__tests__/tags/show-await.marko_3*shell"], $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko_2_input_flag#0:4/subscribe", $cg__input_flag);
			$wi__input_promise__OR__input_flag && _subscribe(_unfilled_if($scope0_reason, 2) && $input_flag__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/show-await.marko", "2:4"), $cg__input_flag && "__tests__/tags/show-await.marko_2_input_flag#0:4/subscribe", $wg__input_flag);
			$wg__input_flag || $wi__input_promise__OR__input_flag && _resume_branch($scope2_id);
		}, void 0, (err) => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(_text_mark($scope4_id, "#text/0", err.message, 2, 4, 0));
			_scope($scope4_id, {}, "__tests__/tags/show-await.marko", "7:6");
		}, 0, "__tests__/tags/show-await.marko_4*content");
		$wi__input_promise__OR__input_flag && _scope($scope1_id, {
			x: $wi__input_flag && ($ui__input_flag || $ui__input_promise) && x,
			"ClosureScopes:x/6": _write_if($scope0_reason, 1) && ($ui__input_promise || $ui__input_flag) && $await_content__x__closures
		}, "__tests__/tags/show-await.marko", "1:2", { x: "1:8" });
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, { "ClosureScopes:input_flag/5": $wi__input_flag && _unfilled_if($scope0_reason, 2) && $input_flag__closures }, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_p#0:8/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_flag = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(14 | _updates_from($scope0_reason, 2) << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: p,
				flag: input.flag
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_flag#0:7/setup");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_flag && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_flag#0:7/setup", "input_flag");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#9/fill", resolve);
	_scope($scope0_id, {
		input_flag: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.flag,
		p: $wi__input_show && p,
		resolve
	}, "__tests__/template.marko", 0, {
		input_flag: ["input.flag"],
		p: "1:6",
		resolve: "2:6"
	}) || $fg__input_flag && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_flag", input.flag, !_server_guard($scope0_reason, 2));
}, 1);
