// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_2*content": "__tests__/tags/show-await.marko_2*content;D ;<b> </b>",
	"__tests__/tags/show-await.marko_1*content": [[[["PatchAwaitBody:#text/1", "__tests__/tags/show-await.marko_2*content"]]], ";D l%;<p> </p><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_value = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_inner__closures = new Set();
	_await($scope0_id, "#text/0", input.value, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", x, $wg__input_value, $scope0_reason, 0)}</p>`);
		_await($scope1_id, "#text/1", input.inner, (y) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", y, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</b>`);
			_scope($scope2_id, {}, "__tests__/tags/show-await.marko", "3:4");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_inner#0:4/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_inner__closures, _scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2"), _client_guard($scope0_reason, 1) && "__tests__/tags/show-await.marko_1_input_inner#0:4/subscribe", $wg__input_value);
		$wg__input_value || _resume_branch($scope1_id);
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
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D l%;<i> </i><!><!>",
	"__tests__/template.marko": [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	"__tests__/template.marko_2*shell": [[
		["__tests__/template.marko_2_v#0:8/subscribe", "__tests__/template.marko_2_inner#0:9/subscribe"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $v__closures = new Set();
	const $inner__closures = new Set();
	const $input_label__closures = new Set();
	const $input_show__closures = new Set();
	let v = input.value;
	let inner = Promise.resolve("i0");
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</i>`);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(10);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				show_await_default({
					value: v,
					inner
				});
				_patch_child_end();
				_subscribe($inner__closures, _subscribe($v__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "8:4"), "__tests__/template.marko_2_v#0:8/subscribe", 0), "__tests__/template.marko_2_inner#0:9/subscribe", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/1", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 2);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:6/subscribe", $cg__input_label);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_show#0:7/subscribe", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:6/subscribe", $wg__input_label || $wg__input_show), $cg__input_show && "__tests__/template.marko_1_input_show#0:7/subscribe", $wg__input_label || $wg__input_show);
		$wg__input_label || $wg__input_show || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_v#8/fill", v);
	_patch_let($scope0_id, "__tests__/template.marko_0_inner#9/fill", inner);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#10/fill", resolve);
	_scope($scope0_id, {
		v: $wi__input_show && v,
		inner: $wi__input_show && inner,
		resolve,
		"ClosureScopes:v/13": $v__closures,
		"ClosureScopes:inner/14": $inner__closures,
		"ClosureScopes:input_label/11": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_label__closures,
		"ClosureScopes:input_show/12": $wi__input_show && _unfilled_if($scope0_reason, 2) && $input_show__closures
	}, "__tests__/template.marko", 0, {
		v: "1:6",
		inner: "2:6",
		resolve: "3:6"
	});
}, 1);
