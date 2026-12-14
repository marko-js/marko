// tags/panel.marko
const $template$1 = "<button class=o>o</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[[
	"PatchTryBody:#text/1",
	"__tests__/tags/panel.marko_1*content",
	"",
	"__tests__/tags/panel.marko_4*content"
]], ["__tests__/tags/panel.marko_0"]];
_shells({
	"__tests__/tags/panel.marko_2*content": "__tests__/tags/panel.marko_2*content __tests__/tags/panel.marko_2_open#0:6/subscribe;b%;<!><!><!>",
	"__tests__/tags/panel.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/panel.marko_2*content"]]], ";b%;<!><!><!>"],
	"__tests__/tags/panel.marko": [$setup$1, "; b%;<button class=o>o</button><!><!>"]
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_b = _write_guard($scope0_reason, 1), $wi__input_b = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_b__closures = new Set();
	const $open__closures = new Set();
	const $input_outer__closures = new Set();
	let open = true;
	_html(`<button class=o>o</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.outer, (v) => {
			const $scope2_id = _scope_id();
			_if(() => {
				if (open) {
					const $scope3_id = _scope_id();
					_html(`<span>${_text_mark($scope3_id, "#text/0", input.b, $wg__input_b)}</span>`);
					_client_guard($scope0_reason, 1) && _patch_render($scope3_id, "__tests__/tags/panel.marko_3_input_b#0:5/subscribe");
					_subscribe($wi__input_b && $input_b__closures, _scope($scope3_id, {}, "__tests__/tags/panel.marko", "5:6"), "__tests__/tags/panel.marko_3_input_b#0:5/subscribe", $wg__input_b);
					return 0;
				}
			}, $scope2_id, "#text/0", 1, 1, 0, 0, 1);
			_subscribe($open__closures, _scope($scope2_id, {}, "__tests__/tags/panel.marko", "4:4"), "__tests__/tags/panel.marko_2_open#0:6/subscribe");
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_outer#0:4/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_outer__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "3:2"), _client_guard($scope0_reason, 0) && "__tests__/tags/panel.marko_1_input_outer#0:4/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/tags/panel.marko_4*content");
	_script($scope0_id, "__tests__/tags/panel.marko_0");
	_patch_let($scope0_id, "__tests__/tags/panel.marko_0_open#6/fill", open);
	_scope($scope0_id, {
		input_b: input.b,
		open,
		"ClosureScopes:input_b/8": $wi__input_b && $input_b__closures,
		"ClosureScopes:open/9": $open__closures,
		"ClosureScopes:input_outer/7": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_outer__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_b: ["input.b"],
		open: "1:6"
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_b#5/subscribers", "input_b");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button class=s>s</button>${_w0}${_w1}<!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)($walks$1, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)($walks$1, $walks$1)};${((_w0, _w1) => `<button class=s>s</button>${_w0}${_w1}<!>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_outer = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let s = "s";
	_html(`<button class=s>s</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(8 | $uf__input_outer << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		b: s,
		outer: input.outer
	});
	_patch_child_end();
	_set_scope_reason($uf__input_outer << 1 | _updates_from($scope0_reason, 1) << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1);
	panel_default({
		b: input.b,
		outer: input.outer
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_s#7/fill", s);
	_scope($scope0_id, {
		s,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { s: "1:6" });
}, 1);
