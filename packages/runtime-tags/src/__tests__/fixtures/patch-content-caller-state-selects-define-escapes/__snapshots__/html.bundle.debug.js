// tags/holder.marko
const $template$2 = "<section><!></section>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/holder.marko": "__tests__/tags/holder.marko;D%;<section><!></section>" });
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.render, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/tags/holder.marko", 0);
});

// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template$1 = "<div><!><!></div>";
const $walks$1 = "D%b%l";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/text-area.marko_1*content": "__tests__/tags/text-area.marko_1*content;b%;<!><!><!>",
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko;D%b%;<div><!><!></div>",
	"__tests__/tags/text-area.marko_2*shell": `__tests__/tags/text-area.marko_2*shell >#childScope/1>;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Actions_content__walks)};${/*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Actions_content__template)}`,
	"__tests__/tags/text-area.marko_3*shell": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l")};${$template$2}`]
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 2), $wg__input_actions = _write_guard($scope0_reason, 2), $wi__input_actions__OR__input_error__OR__input_open = _write_if($scope0_reason, 1), $wg__input_error = _write_guard($scope0_reason, 3), $ui__input_error__OR__input_open = _unfilled_if($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 3), $cg__input_open = _client_guard($scope0_reason, 4), $ui__input_open = _unfilled_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_actions__closures = new Set();
	const Actions = { content: _content_resume("__tests__/tags/text-area.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 2);
		$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_actions#0:4/subscribe");
		$wi__input_actions__OR__input_error__OR__input_open && _subscribe(_unfilled_if($scope0_reason, 2) && $input_actions__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "1:2"), $cg__input_actions && "__tests__/tags/text-area.marko_1_input_actions#0:4/subscribe", $wg__input_actions);
		$wg__input_actions || $wi__input_actions__OR__input_error__OR__input_open && _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 3)}</span>`);
			const $childScope = _peek_scope_id($scope2_id, "#childScope/1", 1, 0, $scope0_id);
			Actions.content({});
			_patch_child_end($childScope, $scope0_id);
			$cg__input_error && _patch_render($scope2_id, "__tests__/tags/text-area.marko_2_input_error#0:5/setup");
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/tags/text-area.marko", "5:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko_2*shell"], $scope0_reason, 3);
	_if(() => {
		if (input.open) {
			const $scope3_id = _scope_id();
			_set_scope_reason(0);
			const $childScope2 = _peek_scope_id($scope3_id, "#childScope/0", 2);
			holder_default({ render: Actions });
			_patch_child_end();
			!$cg__input_open && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:Actions", Actions);
			_scope($scope3_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/tags/text-area.marko", "9:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["__tests__/tags/text-area.marko_3*shell"], $scope0_reason, 4);
	_html("</div>");
	$ui__input_open && _patch_write($scope0_id, "PatchWrite:Actions", Actions, 1);
	_scope($scope0_id, {
		input_actions: _write_if($scope0_reason, 0) && ($ui__input_error__OR__input_open || _unfilled_if($scope0_reason, 2)) && input.actions,
		Actions: $ui__input_open && Actions,
		"ClosureScopes:input_actions/8": _write_if($scope0_reason, 2) && $input_actions__closures
	}, "__tests__/tags/text-area.marko", 0, {
		input_actions: ["input.actions"],
		Actions: "1:9"
	}) || _filled_guard($scope0_reason, 2) && $ui__input_error__OR__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 2)) && ($cg__input_error || $cg__input_open) && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko_0_input_actions#4/subscribers", "input_actions");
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
	_set_scope_reason(158 | _updates_from($scope0_reason, 0) << 9);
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
