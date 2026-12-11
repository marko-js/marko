// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_2*content": "__tests__/tags/show-await.marko_2*content;D ;<b> </b>",
	"__tests__/tags/show-await.marko_1*content": [[[["PatchAwaitBody:#text/2", "__tests__/tags/show-await.marko_2*content"]]], ";D%c%l%;<p><!>:<!></p><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_inner__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 2)}:${_text_mark($scope1_id, "#text/1", x, $wg__input_promise * 2, $scope0_reason, 1)}</p>`);
		_await($scope1_id, "#text/2", input.inner, (y) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", y, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</b>`);
			_scope($scope2_id, {}, "__tests__/tags/show-await.marko", "3:4");
		}, 1, 0, 1, 0, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_inner#0:5/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_inner__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2"), $cg__input_label && "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe", $wg__input_promise || $wg__input_label), _client_guard($scope0_reason, 3) && "__tests__/tags/show-await.marko_1_input_inner#0:5/subscribe", $wg__input_promise || $wg__input_label);
		$wg__input_promise || $wg__input_label || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		"ClosureScopes:input_label/6": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures,
		"ClosureScopes:input_inner/7": _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_inner__closures
	}, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_p#0:9/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_inner = _filled_guard($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(8 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 4) << 5 | _updates_from($scope0_reason, 3) << 7));
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: p,
				inner: input.inner,
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_inner#0:7/setup");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:8/setup");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_inner && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_inner#0:7/setup", "input_inner");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:8/setup", "input_label");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_p#9/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#10/fill", resolve);
	_scope($scope0_id, {
		input_inner: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.inner,
		input_label: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.label,
		p: $wi__input_show && p,
		resolve
	}, "__tests__/template.marko", 0, {
		input_inner: ["input.inner"],
		input_label: ["input.label"],
		p: "1:6",
		resolve: "2:6"
	}) || ($fg__input_inner && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !_server_guard($scope0_reason, 3)), $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 4)));
}, 1);
