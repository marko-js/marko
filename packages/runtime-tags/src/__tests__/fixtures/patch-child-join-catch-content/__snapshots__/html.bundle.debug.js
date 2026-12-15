// tags/wrapper.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
function boom() {
	throw new Error("SHOWN_message");
}
const $setup$2 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/wrapper.marko_2*content",
	"__tests__/tags/wrapper.marko_1*content"
]]];
_shells({
	"__tests__/tags/wrapper.marko_2*content": "__tests__/tags/wrapper.marko_2*content;D ;<p> </p>",
	"__tests__/tags/wrapper.marko_1*content": "__tests__/tags/wrapper.marko_1*content",
	"__tests__/tags/wrapper.marko": [$setup$2, ";b%;<!><!><!>"]
});
var wrapper_default = _template("__tests__/tags/wrapper.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fallback = _client_guard($scope0_reason, 0), $wg__input_fallback = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail = _write_guard($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_fallback__closures = new Set();
	const $input_fail__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/tags/wrapper.marko_2_input_fail#0:4/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/tags/wrapper.marko", "4:2"), $cg__input_fail && "__tests__/tags/wrapper.marko_2_input_fail#0:4/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", input.fallback, {}, 2, 0, 0, $wg__input_fallback, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/wrapper.marko_1_input_fallback#0:3/subscribe", $cg__input_fallback);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fallback__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/wrapper.marko", "6:4"), $cg__input_fallback && "__tests__/tags/wrapper.marko_1_input_fallback#0:3/subscribe", $wg__input_fallback);
		$wg__input_fallback || _resume_branch($scope1_id);
	}, 0, "__tests__/tags/wrapper.marko_1*content", "__tests__/tags/wrapper.marko_2*content");
	_scope($scope0_id, {
		input_fallback: input.fallback,
		"ClosureScopes:input_fallback/5": _write_if($scope0_reason, 0) && $input_fallback__closures,
		"ClosureScopes:input_fail/6": $wi__input_fail && _unfilled_if($scope0_reason, 1) && $input_fail__closures
	}, "__tests__/tags/wrapper.marko", 0, { input_fallback: ["input.fallback"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_fallback", input.fallback, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/wrapper.marko_0_input_fallback#3/subscribers", "input_fallback");
});

// tags/panel.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/panel.marko_1*content": "__tests__/tags/panel.marko_1*content",
	"__tests__/tags/panel.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$2)}`]
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 2), $wg__input_a__OR__input_b = _write_guard($scope0_reason, 0), $cg__input_b = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	const $input_b__closures = new Set();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrapper_default({
		fail: input.fail,
		fallback: attrTag({ content: _content_resume("__tests__/tags/panel.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "#text/0", input.a + input.b, $wg__input_a__OR__input_b, $scope0_reason, 0)}</em>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_a#0:4/subscribe");
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_b#0:5/subscribe");
			_patch_render($scope1_id, "__tests__/tags/panel.marko_1_input_a#0:4_input_b#0:5/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_a" : "") + (_filled_guard($scope0_reason, 3) ? " ^input_b" : "")).slice(1), $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_b__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "2:4"), $cg__input_a && "__tests__/tags/panel.marko_1_input_a#0:4/subscribe", $wg__input_a__OR__input_b), $cg__input_b && "__tests__/tags/panel.marko_1_input_b#0:5/subscribe", $wg__input_a__OR__input_b);
			$wg__input_a__OR__input_b || _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_scope($scope0_id, {
		input_a: input.a,
		input_b: input.b,
		"ClosureScopes:input_a/6": _write_if($scope0_reason, 2) && $input_a__closures,
		"ClosureScopes:input_b/7": _write_if($scope0_reason, 3) && $input_b__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/panel.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"]
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_a#4/subscribers", "input_a"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_b#5/subscribers", "input_b"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($walks$1, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($walks$1, $walks$1)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_fail = _updates_from($scope0_reason, 2), $uf__input_a = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = "k";
	_set_scope_reason(134 | ($uf__input_fail << 3 | $uf__input_a << 5));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({
		a: input.a,
		b: n,
		fail: input.fail
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | $uf__input_fail << 3 | $uf__input_a << 5 | _updates_from($scope0_reason, 3) << 7);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	panel_default({
		a: input.a,
		b: input.b,
		fail: input.fail
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#8/fill", n);
	_scope($scope0_id, {
		n,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
