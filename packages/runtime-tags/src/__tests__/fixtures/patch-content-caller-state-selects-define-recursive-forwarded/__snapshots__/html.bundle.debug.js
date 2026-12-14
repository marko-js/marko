// tags/text-area.marko
const $Tree_content__walks = "b%b%c";
const $Tree_content__template = "<!><!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($Tree_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($Tree_content__walks);
const $setup$1 = [["#childScope/0>"]];
_shells({
	"__tests__/tags/text-area.marko": `__tests__/tags/text-area.marko #childScope/0>;${((_w0) => `D/${_w0}&l`)($Tree_content__walks)};${((_w0) => `<div>${_w0}</div>`)($Tree_content__template)}`,
	"__tests__/tags/text-area.marko_2*shell": `__tests__/tags/text-area.marko_2*shell >>#childScope/0>;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template)}`,
	"__tests__/tags/text-area.marko_3*shell": "__tests__/tags/text-area.marko_3*shell;b%;<!><!><!>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_open = _updates_from($scope0_reason, 1), $cg__input_open = _client_guard($scope0_reason, 1), $wi__input_open = _write_if($scope0_reason, 1), $uf__input_error = _updates_from($scope0_reason, 2), $uf__input_actions = _updates_from($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_open__closures = new Set();
	const Tree = { content: _content("__tests__/tags/text-area.marko_1*content", ({ depth, show, actions }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $uf__actions = _updates_from($scope1_reason, 5), $cg__actions = _client_guard($scope1_reason, 5), $ui__depth__OR__show = _unfilled_if($scope1_reason, 0), $fg__actions = _filled_guard($scope1_reason, 5), $wi__depth__OR__show = _write_if($scope1_reason, 0);
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "#text/0", actions, {}, 2, 0, 0, _write_guard($scope1_reason, 5), $scope1_reason, 5);
				$cg__actions && _patch_render($scope3_id, "__tests__/tags/text-area.marko_3_actions#1:6/setup");
				_write_if($scope1_reason, 2) && _scope($scope3_id, { _: _write_if($scope1_reason, 5) && _scope_with_id($scope1_id) }, "__tests__/tags/text-area.marko", "2:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope1_reason, 4), 1, 0, 0, ["__tests__/tags/text-area.marko_3*shell"], $scope1_reason, 4);
		_if(() => {
			if (depth) {
				const $scope2_id = _scope_id();
				_set_scope_reason($uf__input_open << 1 | _updates_from($scope1_reason, 1) << 3 | ($uf__input_open | $uf__actions) << 5 | $uf__input_open << 9 | $uf__actions << 11);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 1, 0, $scope0_id);
				Tree.content({
					depth: depth - 1,
					show: input.open,
					actions
				});
				_patch_child_end($childScope, $scope0_id);
				$cg__input_open && _patch_render($scope2_id, "__tests__/tags/text-area.marko_2_input_open#0:3/subscribe");
				$cg__actions && _patch_render($scope2_id, "__tests__/tags/text-area.marko_2_actions#1:6/setup");
				_subscribe(_unfilled_if($scope0_reason, 1) && $input_open__closures, _scope($scope2_id, {
					_: ($wi__input_open || _write_if($scope1_reason, 1)) && _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/tags/text-area.marko", "5:4"), $cg__input_open && "__tests__/tags/text-area.marko_2_input_open#0:3/subscribe", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/1", 1, 0, 1, 0, 0, ["__tests__/tags/text-area.marko_2*shell"], $scope1_reason, 3);
		$fg__actions && _client_guard($scope1_reason, 4) && _patch_render($scope1_id, "__tests__/tags/text-area.marko_3_actions#1:6/setup", "actions");
		($wi__input_open || $wi__depth__OR__show) && _scope($scope1_id, {
			actions: $wi__depth__OR__show && ($ui__depth__OR__show || _unfilled_if($scope1_reason, 5)) && actions,
			_: $wi__input_open && _scope_with_id($scope0_id)
		}, "__tests__/tags/text-area.marko", "1:2", { actions: "1:29" }) || $fg__actions && $ui__depth__OR__show && _patch_write($scope1_id, "PatchMarkedWrite:actions", actions, !_server_guard($scope1_reason, 5));
	}, $scope0_id) };
	_html("<div>");
	_set_scope_reason($uf__input_error << 1 | $uf__input_actions << 3 | _updates_from($scope0_reason, 0) << 5 | $uf__input_error << 9 | $uf__input_actions << 11);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 2);
	Tree.content({
		depth: 1,
		show: input.error,
		actions: input.actions
	});
	_patch_child_end();
	_html("</div>");
	_scope($scope0_id, {
		"ClosureScopes:input_open/6": $wi__input_open && $input_open__closures,
		"#childScope/0": _existing_scope($childScope2)
	}, "__tests__/tags/text-area.marko", 0, { input_open: ["input.open"] });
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
	_set_scope_reason(34 | _updates_from($scope0_reason, 0) << 3);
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
