// tags/text-area.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko; ;<div></div>",
	"__tests__/tags/text-area.marko_1*shell": "__tests__/tags/text-area.marko_1*shell;D l%;<span> </span><!><!>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 2), $ui__input_error__OR__input_count = _unfilled_if($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 2), $ui__input_error = _unfilled_if($scope0_reason, 2), $fg__input_count = _filled_guard($scope0_reason, 3), $fg__input_actions = _filled_guard($scope0_reason, 4), $cg__input_error = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "#text/0", input.error + input.count, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span>`);
			_dynamic_tag($scope1_id, "#text/1", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_actions#0:5/setup");
			_patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_error#0:3_input_count#0:4/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_error" : "") + (_filled_guard($scope0_reason, 3) ? " ^input_count" : "")).slice(1), $scope0_reason, 0);
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#div/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko_1*shell"], $scope0_reason, 2);
	_html(`</div>${_el_mark($scope0_id, "#div/0", $wg__input_error)}`);
	$fg__input_count && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko_1_input_count#0:4/setup", "input_count");
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko_1_input_actions#0:5/setup", "input_actions");
	_scope($scope0_id, {
		input_error: _write_if($scope0_reason, 3) && $ui__input_error__OR__input_count && input.error,
		input_count: $wi__input_error && $ui__input_error__OR__input_count && input.count,
		input_actions: $wi__input_error && ($ui__input_error || _unfilled_if($scope0_reason, 4)) && input.actions
	}, "__tests__/tags/text-area.marko", 0, {
		input_error: ["input.error"],
		input_count: ["input.count"],
		input_actions: ["input.actions"]
	}) || (_filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 2)), $fg__input_count && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_count", input.count, !_server_guard($scope0_reason, 3)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content !__tests__/template.marko_1",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)(" b")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_set_scope_reason(158 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_area_default({
		error: input.error,
		count,
		actions: attrTag({ content: _content_resume("__tests__/template.marko_1*content", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>+</button>${_el_mark($scope1_id, "#button/0")}`);
			_script($scope1_id, "__tests__/template.marko_1");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4");
		}, $scope0_id) })
	});
	_patch_child_end();
	_patch_let($scope0_id, "__tests__/template.marko_0_count#4/fill", count);
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
	_resume_branch($scope0_id);
}, 1);
