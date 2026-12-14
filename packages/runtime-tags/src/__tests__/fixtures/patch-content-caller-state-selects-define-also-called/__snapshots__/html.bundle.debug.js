// tags/text-area.marko
const $template$1 = "<div><textarea></textarea><!></div>";
const $walks$1 = "D b%l";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko;D b%;<div><textarea></textarea><!></div>",
	"__tests__/tags/text-area.marko_1*shell": "__tests__/tags/text-area.marko_1*shell;D%b%;<div><!><!></div>",
	"__tests__/tags/text-area.marko_2*shell": "__tests__/tags/text-area.marko_2*shell;D ;<span> </span>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 3), $wi__input_actions__OR__input_error = _write_if($scope0_reason, 0), $ui__input_actions__OR__input_error = _unfilled_if($scope0_reason, 0), $fg__input_onKeyDown = _filled_guard($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 3), $ui__input_actions = _unfilled_if($scope0_reason, 2), $cg__input_actions = _client_guard($scope0_reason, 2), $fg__input_actions = _filled_guard($scope0_reason, 2), $fg__input_error = _filled_guard($scope0_reason, 3), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_error__closures = new Set();
	_html(`<div><textarea></textarea>${_el_mark($scope0_id, "#textarea/0")}`);
	_if(() => {
		if (input.actions || input.error) {
			const $scope1_id = _scope_id();
			_html("<div>");
			_if(() => {
				if (input.error) {
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 3)}</span>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/tags/text-area.marko_2_input_error#0:6/subscribe", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }, "__tests__/tags/text-area.marko", "5:8"), $cg__input_error && "__tests__/tags/text-area.marko_2_input_error#0:6/subscribe", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "#text/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko_2*shell"], $scope0_reason, 3);
			_dynamic_tag($scope1_id, "#text/1", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_actions#0:5/setup");
			$cg__input_error && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_error#0:6/setup");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/text-area.marko_1*shell"], $scope0_reason, 0);
	_html("</div>");
	_script($scope0_id, "__tests__/tags/text-area.marko_0_input_onKeyDown#4", 1, $fg__input_onKeyDown);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko_1_input_actions#0:5/setup", "input_actions");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "__tests__/tags/text-area.marko_1_input_error#0:6/setup", "input_error");
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "__tests__/tags/text-area.marko_0_input_actions#5_input_error#6/setup", (($fg__input_actions ? " input_actions" : "") + ($fg__input_error ? " input_error" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_onKeyDown: input.onKeyDown,
		input_actions: $wi__input_error && ($ui__input_actions__OR__input_error || $ui__input_actions) && input.actions,
		input_error: _write_if($scope0_reason, 2) && ($ui__input_actions__OR__input_error || $ui__input_error) && input.error,
		"ClosureScopes:input_error/9": $wi__input_error && $ui__input_actions__OR__input_error && $input_error__closures
	}, "__tests__/tags/text-area.marko", 0, {
		input_onKeyDown: ["input.onKeyDown"],
		input_actions: ["input.actions"],
		input_error: ["input.error"]
	}) || ($fg__input_onKeyDown && _patch_write($scope0_id, "PatchMarkedWrite:input_onKeyDown", input.onKeyDown, !_server_guard($scope0_reason, 1)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 2)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 3)) && $cg__input_actions && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko_0_input_error#6/subscribers", "input_error"));
});

// template.marko
const $Actions_content__walks = "Db%l";
const $Actions_content__template = "<button>send <!></button>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%b b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&%b b`)($walks$1)};${((_w0) => `${_w0}<!><button class=toggle>toggle</button>`)($template$1)}`],
	"__tests__/template.marko_1*shell": `__tests__/template.marko_1*shell;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Actions_content__walks)};${$Actions_content__template}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_open = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let error = undefined;
	const Actions = { content: _content_resume("__tests__/template.marko_2*content", ({ label }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<button>send ${_text_mark($scope2_id, "#text/0", label, _write_guard($scope2_reason, 0) * 2, $scope2_reason, 0)}</button>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "2:2");
	}, $scope0_id) };
	_set_scope_reason(130);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_area_default({
		error,
		actions: Actions
	});
	_patch_child_end();
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/0", 1);
			Actions.content({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:6/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope2)
			}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:6/setup", "input_label");
	_patch_let($scope0_id, "__tests__/template.marko_0_error#7/fill", error);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 0) && ($ui__input_open || _unfilled_if($scope0_reason, 1)) && input.label,
		error,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		error: "1:6"
	}) || $fg__input_label && $ui__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
}, 1);
