// tags/text-area.marko
const $Tree_content__walks = "b%b%c";
const $Tree_content__template = "<!><!><!><!>";
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko; ;<div></div>",
	"__tests__/tags/text-area.marko_2*shell": `__tests__/tags/text-area.marko_2*shell >#childScope/1>;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Tree_content__template)}`,
	"__tests__/tags/text-area.marko_3*shell": `__tests__/tags/text-area.marko_3*shell >>#childScope/0>;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template)}`
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 1), $wg__input_actions = _write_guard($scope0_reason, 1), $wi__input_actions__OR__input_error = _write_if($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 2), $wg__input_error = _write_guard($scope0_reason, 2), $ui__input_error = _unfilled_if($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_actions__closures = new Set();
	const Tree = { content: _content("__tests__/tags/text-area.marko_1*content", ({ depth }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 1);
		_if(() => {
			if (depth) {
				const $scope3_id = _scope_id();
				_set_scope_reason(0);
				const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 1, 0, $scope0_id);
				Tree.content({ depth: depth - 1 });
				_patch_child_end($childScope, $scope0_id);
				_scope($scope3_id, {
					_: $wi__input_error && _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/tags/text-area.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/1", 1, 0, 1, 0, 0, ["__tests__/tags/text-area.marko_3*shell"], $scope1_reason, 0);
		$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/text-area.marko_1_input_actions#0:3/subscribe");
		$wi__input_actions__OR__input_error && _subscribe(_unfilled_if($scope0_reason, 1) && $input_actions__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "1:2"), $cg__input_actions && "__tests__/tags/text-area.marko_1_input_actions#0:3/subscribe", $wg__input_actions);
		$wg__input_actions || $wi__input_actions__OR__input_error && _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 2)}</span>`);
			_set_scope_reason(0);
			const $childScope2 = _peek_scope_id($scope2_id, "#childScope/1", 2, 0, $scope0_id);
			Tree.content({ depth: 1 });
			_patch_child_end($childScope2, $scope0_id);
			$cg__input_error && _patch_render($scope2_id, "__tests__/tags/text-area.marko_2_input_error#0:4/setup");
			_scope($scope2_id, {
				_: $wi__input_error && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope2)
			}, "__tests__/tags/text-area.marko", "8:4");
			return 0;
		}
	}, $scope0_id, "#div/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko_2*shell"], $scope0_reason, 2);
	_html(`</div>${_el_mark($scope0_id, "#div/0", $wg__input_error)}`);
	_scope($scope0_id, {
		input_actions: $wi__input_error && ($ui__input_error || _unfilled_if($scope0_reason, 1)) && input.actions,
		"ClosureScopes:input_actions/5": _write_if($scope0_reason, 1) && $input_actions__closures
	}, "__tests__/tags/text-area.marko", 0, { input_actions: ["input.actions"] }) || _filled_guard($scope0_reason, 1) && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 1)) && $cg__input_error && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko_0_input_actions#3/subscribers", "input_actions");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)(" b");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)(" b")};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	let error = undefined;
	_set_scope_reason(34);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_area_default({
		error,
		actions: attrTag({ content: _content_resume("__tests__/template.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>send ${_text_mark($scope1_id, "#text/0", input.title, $wg__input_title * 2)}</button>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_title#0:4/subscribe");
			_subscribe($wi__input_title && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), "__tests__/template.marko_1_input_title#0:4/subscribe", $wg__input_title);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_error#5/fill", error);
	_scope($scope0_id, {
		input_title: input.title,
		error,
		"ClosureScopes:input_title/6": $wi__input_title && $input_title__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		error: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_title#4/subscribers", "input_title");
}, 1);
