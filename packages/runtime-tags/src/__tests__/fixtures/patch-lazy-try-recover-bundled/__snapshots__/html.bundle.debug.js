// tags/wrap.marko
const $template$2 = "<button>toggle</button><div><!></div><!><!>";
const $walks$2 = " bD%l%c";
const $setup$2 = [[], ["__tests__/tags/wrap.marko_0"]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko !__tests__/tags/wrap.marko_0; bD%l%;<button>toggle</button><div><!></div><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_content = _write_guard($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}<div>`);
	_dynamic_tag($scope0_id, "#text/1", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 0);
	_html("</div>");
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html("<section>");
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 8, 0, 0, $wg__input_content);
			_html("</section>");
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/wrap.marko_1_input_content#0:5/setup");
			_scope($scope1_id, {}, "__tests__/tags/wrap.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/tags/wrap.marko_0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/wrap.marko_1_input_content#0:5/setup", "input_content");
	_patch_let($scope0_id, "__tests__/tags/wrap.marko_0_open#6/fill", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/wrap.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// child.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$2);
function check(fail, x) {
	if (fail) throw new Error("boom " + x);
	return x;
}
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/child.marko_3*content": "__tests__/child.marko_3*content",
	"__tests__/child.marko_2*content": "",
	"__tests__/child.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/child.marko_2*content",
		"__tests__/child.marko_3*content"
	]]]],
	"__tests__/child.marko": [$setup$1, `;${((_w0) => `/${_w0}&b`)($walks$2)};${((_w0) => `${_w0}<!>`)($template$2)}`]
});
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail__OR__input_x = _write_guard($scope0_reason, 0), $cg__input_x = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_fail__closures = new Set();
	const $input_x__closures = new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({ content: _content_resume("__tests__/child.marko_1*content", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", check(input.fail, input.x), $wg__input_fail__OR__input_x, $scope0_reason, 0)}</p>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/child.marko_2_input_fail#0:3/subscribe");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/child.marko_2_input_x#0:4/subscribe");
			_patch_render($scope2_id, "__tests__/child.marko_2_input_fail#0:3_input_x#0:4/setup", ((_filled_guard($scope0_reason, 1) ? " ^^input_fail" : "") + (_filled_guard($scope0_reason, 2) ? " ^^input_x" : "")).slice(1), $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_x__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/child.marko", "6:4"), $cg__input_fail && "__tests__/child.marko_2_input_fail#0:3/subscribe", $wg__input_fail__OR__input_x), $cg__input_x && "__tests__/child.marko_2_input_x#0:4/subscribe", $wg__input_fail__OR__input_x);
			$wg__input_fail__OR__input_x || _resume_branch($scope2_id);
		}, void 0, (err) => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}</b>`);
			_scope($scope3_id, {}, "__tests__/child.marko", "8:6");
		}, 0, "__tests__/child.marko_3*content", "__tests__/child.marko_2*content", 1);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/child.marko", "5:2");
	}, $scope0_id) });
	_patch_child_end();
	_scope($scope0_id, {
		input_fail: input.fail,
		input_x: input.x,
		"ClosureScopes:input_fail/5": _write_if($scope0_reason, 1) && $input_fail__closures,
		"ClosureScopes:input_x/6": _write_if($scope0_reason, 2) && $input_x__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/child.marko", 0, {
		input_fail: ["input.fail"],
		input_x: ["input.x"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/child.marko_0_input_fail#3/subscribers", "input_fail"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/child.marko_0_input_x#4/subscribers", "input_x"));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_fail = _filled_guard($scope0_reason, 2), $fg__input_x = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 3) << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			$Child_withLoadAssets({
				fail: input.fail,
				x: input.x
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_fail#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_x#0:5/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$fg__input_fail && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_fail#0:4/setup", "input_fail");
	$fg__input_x && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_x#0:5/setup", "input_x");
	_scope($scope0_id, {
		input_fail: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.fail,
		input_x: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.x
	}, "__tests__/template.marko", 0, {
		input_fail: ["input.fail"],
		input_x: ["input.x"]
	}) || ($fg__input_fail && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 2)), $fg__input_x && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 3)));
}, 1);
