// tags/wrapper.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom() {
	throw new Error("SHOWN_message");
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/wrapper.marko_2*content",
	"__tests__/tags/wrapper.marko_1*content"
]]];
_shells({
	"__tests__/tags/wrapper.marko_2*content": "__tests__/tags/wrapper.marko_2*content;D l%;<p> </p><!><!>",
	"__tests__/tags/wrapper.marko_1*content": "__tests__/tags/wrapper.marko_1*content",
	"__tests__/tags/wrapper.marko": [$setup$1, ";b%;<!><!><!>"]
});
var wrapper_default = _template("__tests__/tags/wrapper.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 1), $wg__input_content = _write_guard($scope0_reason, 1), $wg__input_fail = _write_guard($scope0_reason, 2), $cg__input_fail = _client_guard($scope0_reason, 2), $wi__input_content = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	const $input_fail__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 2)}</p>`);
		_dynamic_tag($scope2_id, "#text/1", input.content, {}, 10, 0, 0, $wg__input_content, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/tags/wrapper.marko_2_input_content#0:3/subscribe", $cg__input_content);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/wrapper.marko_2_input_fail#0:4/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_content__closures, _scope($scope2_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_content/5": $wi__input_content && 1
		}, "__tests__/tags/wrapper.marko", "4:2"), $cg__input_content && "__tests__/tags/wrapper.marko_2_input_content#0:3/subscribe", $wg__input_content || $wg__input_fail), $cg__input_fail && "__tests__/tags/wrapper.marko_2_input_fail#0:4/subscribe", $wg__input_content || $wg__input_fail);
		$wg__input_content || $wg__input_fail || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/wrapper.marko_1_input_content#0:3/subscribe", $cg__input_content);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/wrapper.marko", "7:4"), $cg__input_content && "__tests__/tags/wrapper.marko_1_input_content#0:3/subscribe", $wg__input_content);
		$wg__input_content || _resume_branch($scope1_id);
	}, 0, "__tests__/tags/wrapper.marko_1*content", "__tests__/tags/wrapper.marko_2*content");
	_scope($scope0_id, {
		input_content: input.content,
		"ClosureScopes:input_content/5": $wi__input_content && $input_content__closures,
		"ClosureScopes:input_fail/6": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_fail__closures
	}, "__tests__/tags/wrapper.marko", 0, { input_content: ["input.content"] }) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/wrapper.marko_0_input_content#3/subscribers", "input_content");
});

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; D l%;<button> </button><!><!>",
	"__tests__/template.marko_3*shell": [[
		["__tests__/template.marko_3_count#0:8/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_show__OR__input_alt = _client_guard($scope0_reason, 0), $ui__input_alt = _unfilled_if($scope0_reason, 3), $ui__input_show__OR__input_alt = _unfilled_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_alt = _filled_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	const A = { content: _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>A ${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label * 2, $scope0_reason, 1)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:5/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:5/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id) };
	const B = { content: _content_resume("__tests__/template.marko_2*content", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<i>B ${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label * 2, $scope0_reason, 1)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:5/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_label/11": $wi__input_label && 1
		}, "__tests__/template.marko", "4:2"), $cg__input_label && "__tests__/template.marko_2_input_label#0:5/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope2_id);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			_set_scope_reason(38 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
			wrapper_default({
				fail: count > 1,
				content: input.alt ? A : B
			});
			_patch_child_end();
			!$cg__input_show__OR__input_alt && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:A", A);
			!$cg__input_show__OR__input_alt && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:B", B);
			_client_guard($scope0_reason, 3) && _patch_render($scope3_id, "__tests__/template.marko_3_input_alt#0:7_A#0:9_B#0:10/setup");
			_scope($scope3_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 2);
	_script($scope0_id, "__tests__/template.marko_0");
	$ui__input_show__OR__input_alt && _patch_write($scope0_id, "PatchWrite:A", A, 1);
	$ui__input_show__OR__input_alt && _patch_write($scope0_id, "PatchWrite:B", B, 1);
	$fg__input_alt && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko_3_input_alt#0:7/setup", "input_alt");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#8/fill", count);
	_scope($scope0_id, {
		input_label: input.label,
		input_alt: _write_if($scope0_reason, 2) && ($ui__input_show || $ui__input_alt) && input.alt,
		count,
		A: ($ui__input_show__OR__input_alt || $ui__input_alt) && A,
		B: ($ui__input_show__OR__input_alt || $ui__input_alt) && B,
		"ClosureScopes:input_label/11": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_alt: ["input.alt"],
		count: "1:6",
		A: "3:9",
		B: "4:9"
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#5/subscribers", "input_label"), $fg__input_alt && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_alt", input.alt, !_server_guard($scope0_reason, 3)));
}, 1);
