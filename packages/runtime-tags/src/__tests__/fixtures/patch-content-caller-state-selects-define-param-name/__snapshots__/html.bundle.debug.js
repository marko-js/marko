// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<div><span> </span>${_w0}</div>`)($Actions_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `E l/${_w0}&l`)($Actions_content__walks);
const $setup$1 = [["#childScope/1>"]];
_shells({
	"__tests__/tags/text-area.marko": `__tests__/tags/text-area.marko #childScope/1>;${((_w0) => `E l/${_w0}&l`)($Actions_content__walks)};${((_w0) => `<div><span> </span>${_w0}</div>`)($Actions_content__template)}`,
	"__tests__/tags/text-area.marko_2*shell": "__tests__/tags/text-area.marko_2*shell;b%;<!><!><!>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 0), $wg__input_actions = _write_guard($scope0_reason, 0), $wi__input_actions = _write_if($scope0_reason, 0), $ui__input_open = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_actions__closures = new Set();
	const Actions = { content: _content("__tests__/tags/text-area.marko_1*content", ({ error }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wi__error = _write_if($scope1_reason, 0);
		_if(() => {
			if (error) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 0);
				$cg__input_actions && _patch_render($scope2_id, "__tests__/tags/text-area.marko_2_input_actions#0:4/subscribe");
				($wi__input_actions || $wi__error) && _subscribe(_unfilled_if($scope0_reason, 0) && $input_actions__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/text-area.marko", "2:4"), $cg__input_actions && "__tests__/tags/text-area.marko_2_input_actions#0:4/subscribe", $wg__input_actions);
				$wg__input_actions || ($wi__input_actions || $wi__error) && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["__tests__/tags/text-area.marko_2*shell"], $scope1_reason, 0);
		($wi__input_actions || $wi__error) && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "1:2");
	}, $scope0_id) };
	_html(`<div><span>${_text_mark($scope0_id, "#text/0", input.error, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span>`);
	_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 1);
	Actions.content({ error: input.open });
	_patch_child_end();
	_html("</div>");
	_scope($scope0_id, {
		input_actions: _write_if($scope0_reason, 2) && ($ui__input_open || _unfilled_if($scope0_reason, 0)) && input.actions,
		"ClosureScopes:input_actions/7": $wi__input_actions && $input_actions__closures,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/tags/text-area.marko", 0, { input_actions: ["input.actions"] }) || _filled_guard($scope0_reason, 0) && $ui__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 0)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko_0_input_actions#4/subscribers", "input_actions");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)($walks$1)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 1), $wg__input_title = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	let error = undefined;
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_area_default({
		error,
		open: input.open,
		actions: attrTag({ content: _content_resume("__tests__/template.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>send ${_text_mark($scope1_id, "#text/0", input.title, $wg__input_title * 2, $scope0_reason, 1)}</button>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_title#0:5/subscribe", $cg__input_title);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), $cg__input_title && "__tests__/template.marko_1_input_title#0:5/subscribe", $wg__input_title);
			$wg__input_title || _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_error#6/fill", error);
	_scope($scope0_id, {
		input_title: input.title,
		error,
		"ClosureScopes:input_title/7": _write_if($scope0_reason, 1) && $input_title__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		error: "1:6"
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_title#5/subscribers", "input_title");
}, 1);
