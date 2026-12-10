// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template$1 = "<div><!><!></div>";
const $walks$1 = "D%b%l";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko;D%b%;<div><!><!></div>",
	"__tests__/tags/text-area.marko_2*shell": "__tests__/tags/text-area.marko_2*shell;b%;<!><!><!>",
	"__tests__/tags/text-area.marko_3*shell": `__tests__/tags/text-area.marko_3*shell >#childScope/1>;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Actions_content__walks)};${/*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Actions_content__template)}`,
	"__tests__/tags/text-area.marko_4*shell": `__tests__/tags/text-area.marko_4*shell >#childScope/0>;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Actions_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Actions_content__template)}`
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 4), $wg__input_actions = _write_guard($scope0_reason, 4), $wi__input_show__OR__input_actions__OR__input_error__OR__input_open = _write_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 5), $ui__input_error__OR__input_open = _unfilled_if($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 5), $ui__input_show__OR__input_error__OR__input_open = _unfilled_if($scope0_reason, 1), $cg__input_open = _client_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	const $input_actions__closures = new Set();
	const $input_show__closures = new Set();
	const Actions = { content: _content("__tests__/tags/text-area.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 4);
				$cg__input_actions && _patch_render($scope2_id, "__tests__/tags/text-area.marko_2_input_actions#0:5/subscribe");
				$wi__input_show__OR__input_actions__OR__input_error__OR__input_open && _subscribe(_unfilled_if($scope0_reason, 4) && $input_actions__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/text-area.marko", "2:4"), $cg__input_actions && "__tests__/tags/text-area.marko_2_input_actions#0:5/subscribe", $wg__input_actions);
				$wg__input_actions || $wi__input_show__OR__input_actions__OR__input_error__OR__input_open && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/tags/text-area.marko_2*shell"], $scope0_reason, 3);
		$cg__input_show && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_show#0:4/subscribe");
		$wi__input_show__OR__input_actions__OR__input_error__OR__input_open && _subscribe(_unfilled_if($scope0_reason, 3) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "1:2"), $cg__input_show && "__tests__/tags/text-area.marko_1_input_show#0:4/subscribe", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_actions__OR__input_error__OR__input_open && _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope3_id = _scope_id();
			_html(`<span>${_text_mark($scope3_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 5)}</span>`);
			const $childScope = _peek_scope_id($scope3_id, "#childScope/1", 1, 0, $scope0_id);
			Actions.content({});
			_patch_child_end($childScope, $scope0_id);
			$cg__input_error && _patch_render($scope3_id, "__tests__/tags/text-area.marko_3_input_error#0:6/setup");
			_scope($scope3_id, {
				_: _write_if($scope0_reason, 5) && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/tags/text-area.marko", "7:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko_3*shell"], $scope0_reason, 5);
	_if(() => {
		if (input.open) {
			const $scope4_id = _scope_id();
			const $childScope2 = _peek_scope_id($scope4_id, "#childScope/0", 2, 0, $scope0_id);
			Actions.content({});
			_patch_child_end($childScope2, $scope0_id);
			_scope($scope4_id, {
				_: _write_if($scope0_reason, 6) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope2)
			}, "__tests__/tags/text-area.marko", "11:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 6), 1, 0, 0, ["__tests__/tags/text-area.marko_4*shell"], $scope0_reason, 6);
	_html("</div>");
	_scope($scope0_id, {
		input_show: _write_if($scope0_reason, 0) && ($ui__input_error__OR__input_open || _unfilled_if($scope0_reason, 3)) && input.show,
		input_actions: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_error__OR__input_open || _unfilled_if($scope0_reason, 4)) && input.actions,
		"ClosureScopes:input_actions/9": _write_if($scope0_reason, 4) && $input_actions__closures,
		"ClosureScopes:input_show/8": _write_if($scope0_reason, 3) && $input_show__closures
	}, "__tests__/tags/text-area.marko", 0, {
		input_show: ["input.show"],
		input_actions: ["input.actions"]
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_error__OR__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 3)) && ($cg__input_error || $cg__input_open) && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko_0_input_show#4/subscribers", "input_show"), _filled_guard($scope0_reason, 4) && $ui__input_show__OR__input_error__OR__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 4)) && ($cg__input_error || $cg__input_open || $cg__input_show) && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko_0_input_actions#5/subscribers", "input_actions"));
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
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let error = undefined;
	_set_scope_reason(2174 | _updates_from($scope0_reason, 0) << 13);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_area_default({
		error,
		open: input.open,
		actions: attrTag({ content: _content_resume("__tests__/template.marko_1*content", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html("<button>send</button>");
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_error#5/fill", error);
	_scope($scope0_id, {
		error,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { error: "1:6" });
}, 1);
