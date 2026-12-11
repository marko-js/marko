// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_5*content": "__tests__/tags/show-await.marko_5*content;D ;<i> </i>",
	"__tests__/tags/show-await.marko_4*content": "__tests__/tags/show-await.marko_4*content",
	"__tests__/tags/show-await.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_5*content"]]], ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko_2*content": [[[[
		"PatchTryBody:#text/2",
		"__tests__/tags/show-await.marko_3*content",
		"__tests__/tags/show-await.marko_4*content"
	]]], ";D%c%l%;<b><!>:<!></b><!><!>"],
	"__tests__/tags/show-await.marko_1*content": [[[["PatchAwaitBody:#text/2", "__tests__/tags/show-await.marko_2*content"]]], ";D%c%l%;<p><!>:<!></p><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 3), $wi__input_deep = _write_if($scope0_reason, 5), $cg__input_label = _client_guard($scope0_reason, 3), $wg__input_inner = _write_guard($scope0_reason, 4), $wg__input_promise = _write_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_deep__closures = new Set();
	const $input_label__closures = new Set();
	const $input_inner__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 3)}:${_text_mark($scope1_id, "#text/1", x, $wg__input_promise * 2, $scope0_reason, 2)}</p>`);
		_await($scope1_id, "#text/2", input.inner, (y) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 3)}:${_text_mark($scope2_id, "#text/1", y, $wg__input_inner * 2, $scope0_reason, 4)}</b>`);
			_try($scope2_id, "#text/2", () => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", input.deep, (z) => {
					const $scope5_id = _scope_id();
					_html(`<i>${_text_mark($scope5_id, "#text/0", z, _write_guard($scope0_reason, 5), $scope0_reason, 5)}</i>`);
					_scope($scope5_id, {}, "__tests__/tags/show-await.marko", "6:8");
				}, 1, 0, 1, 0, $scope0_reason, 5);
				_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope3_id, "__tests__/tags/show-await.marko_3_input_deep#0:6/subscribe", 1);
				$wi__input_deep && _subscribe(_unfilled_if($scope0_reason, 5) && $input_deep__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/tags/show-await.marko", "5:6"), _client_guard($scope0_reason, 5) && "__tests__/tags/show-await.marko_3_input_deep#0:6/subscribe", 0);
				$wi__input_deep && _resume_branch($scope3_id);
			}, void 0, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("<u>caught</u>");
			}, 0, "__tests__/tags/show-await.marko_4*content");
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko_2_input_label#0:4/subscribe", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, { "ClosureSignalIndex:input_label/7": $wi__input_label && 1 }, "__tests__/tags/show-await.marko", "3:4"), $cg__input_label && "__tests__/tags/show-await.marko_2_input_label#0:4/subscribe", $wg__input_label || $wg__input_inner);
			$wg__input_label || $wg__input_inner || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 4);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_inner#0:5/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_inner__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2"), $cg__input_label && "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe", $wg__input_promise || $wg__input_label), _client_guard($scope0_reason, 4) && "__tests__/tags/show-await.marko_1_input_inner#0:5/subscribe", $wg__input_promise || $wg__input_label);
		$wg__input_promise || $wg__input_label || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 2);
	_scope($scope0_id, {
		"ClosureScopes:input_deep/9": $wi__input_deep && _unfilled_if($scope0_reason, 5) && $input_deep__closures,
		"ClosureScopes:input_label/7": $wi__input_label && _unfilled_if($scope0_reason, 3) && $input_label__closures,
		"ClosureScopes:input_inner/8": _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_inner__closures
	}, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle-p>settle p</button><button class=settle-q>settle q</button><!><!>";
const $walks = " b b b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b b%;<button class=open>pend</button><button class=settle-p>settle p</button><button class=settle-q>settle q</button><!><!>",
	"__tests__/template.marko_1*shell": [[
		[
			"__tests__/template.marko_1_p#0:11/setup",
			"__tests__/template.marko_1_q#0:12/setup",
			"__tests__/template.marko_1_d#0:13/setup"
		],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let q = input.inner;
	let d = input.deep;
	let resolveP = void 0;
	let resolveQ = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button class=settle-p>settle p</button>${_el_mark($scope0_id, "#button/1")}<button class=settle-q>settle q</button>${_el_mark($scope0_id, "#button/2")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2622 | _updates_from($scope0_reason, 4) << 7);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: p,
				inner: q,
				deep: d,
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:10/setup");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "9:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 3);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_label && _client_guard($scope0_reason, 3) && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:10/setup", "input_label");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#11/fill", p);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_q#12/fill", q);
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "__tests__/template.marko_0_d#13/fill", d);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolveP#14/fill", resolveP);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolveQ#15/fill", resolveQ);
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.label,
		p: $wi__input_show && p,
		q: $wi__input_show && q,
		d: $wi__input_show && d,
		resolveP,
		resolveQ
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		p: "1:6",
		q: "2:6",
		d: "3:6",
		resolveP: "4:6",
		resolveQ: "5:6"
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 4));
}, 1);
