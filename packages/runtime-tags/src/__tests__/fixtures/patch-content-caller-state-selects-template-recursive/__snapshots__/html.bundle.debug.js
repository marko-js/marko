// tags/tree.marko
const $template$1 = "<div><!><!></div>";
const $walks$1 = "D%b%l";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/tree.marko": "__tests__/tags/tree.marko;D%b%;<div><!><!></div>",
	"__tests__/tags/tree.marko_1*shell": "__tests__/tags/tree.marko_1*shell;b%;<!><!><!>",
	"__tests__/tags/tree.marko_2*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
const $content = (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_actions__OR__input_depth = _updates_from($scope0_reason, 2), $uf__input_actions = _updates_from($scope0_reason, 7), $uf__input_depth = _updates_from($scope0_reason, 8), $cg__input_actions = _client_guard($scope0_reason, 7), $ui__input_error__OR__input_depth = _unfilled_if($scope0_reason, 1), $ui__input_depth = _unfilled_if($scope0_reason, 8), $fg__input_actions = _filled_guard($scope0_reason, 7), $cg__input_depth = _client_guard($scope0_reason, 8), $fg__input_open = _filled_guard($scope0_reason, 9);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 7), $scope0_reason, 7);
			$cg__input_actions && _patch_render($scope1_id, "__tests__/tags/tree.marko_1_input_actions#0:5/setup");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 7) && _scope_with_id($scope0_id) }, "__tests__/tags/tree.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 6), 1, 0, 0, ["__tests__/tags/tree.marko_1*shell"], $scope0_reason, 6);
	_if(() => {
		if (input.depth) {
			const $scope2_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | _updates_from($scope0_reason, 4) << 3 | $uf__input_actions__OR__input_depth << 5 | $uf__input_actions << 7 | $uf__input_depth << 9 | $uf__input_actions__OR__input_depth << 11 | _updates_from($scope0_reason, 9) << 13 | $uf__input_actions << 15 | $uf__input_depth << 17);
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 1);
			$content({
				depth: input.depth - 1,
				error: input.open,
				actions: input.actions
			});
			_patch_child_end();
			$cg__input_actions && _patch_render($scope2_id, "__tests__/tags/tree.marko_2_input_actions#0:5/setup");
			$cg__input_depth && _patch_render($scope2_id, "__tests__/tags/tree.marko_2_input_depth#0:6/setup");
			_client_guard($scope0_reason, 9) && _patch_render($scope2_id, "__tests__/tags/tree.marko_2_input_open#0:7/setup");
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 5) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/tags/tree.marko", "5:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 8), 1, 0, 0, ["__tests__/tags/tree.marko_2*shell"], $scope0_reason, 8);
	_html("</div>");
	$fg__input_actions && _client_guard($scope0_reason, 6) && _patch_render($scope0_id, "__tests__/tags/tree.marko_1_input_actions#0:5/setup", "input_actions");
	$fg__input_actions && $cg__input_depth && _patch_render($scope0_id, "__tests__/tags/tree.marko_2_input_actions#0:5/setup", "input_actions");
	$fg__input_open && $cg__input_depth && _patch_render($scope0_id, "__tests__/tags/tree.marko_2_input_open#0:7/setup", "input_open");
	_scope($scope0_id, {
		input_actions: _write_if($scope0_reason, 1) && ($ui__input_error__OR__input_depth || _unfilled_if($scope0_reason, 7)) && input.actions,
		input_open: _write_if($scope0_reason, 8) && ($ui__input_depth || _unfilled_if($scope0_reason, 9)) && input.open
	}, "__tests__/tags/tree.marko", 0, {
		input_actions: ["input.actions"],
		input_open: ["input.open"]
	}) || ($fg__input_actions && $ui__input_error__OR__input_depth && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 7)), $fg__input_open && $ui__input_depth && _patch_write($scope0_id, "PatchMarkedWrite:input_open", input.open, !_server_guard($scope0_reason, 9)));
};
var tree_default = _template("__tests__/tags/tree.marko", $content);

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
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 1), $wg__input_title = _write_guard($scope0_reason, 1), $uf__input_open = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	let error = undefined;
	_set_scope_reason(8202 | ($uf__input_open << 7 | $uf__input_open << 9 | $uf__input_open << 11 | $uf__input_open << 19));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	tree_default({
		depth: 1,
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
