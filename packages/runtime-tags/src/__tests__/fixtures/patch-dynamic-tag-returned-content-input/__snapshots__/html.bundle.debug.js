// tags/a.marko
const $template$4 = "";
const $walks$4 = "";
const $setup$4 = [[]];
_shells({ "__tests__/tags/a.marko": "^__tests__/tags/a.marko," });
var a_default = _template("__tests__/tags/a.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = true;
	return $return;
});

// tags/b.marko
const $template$3 = "<i></i>";
const $walks$3 = "b";
const $setup$3 = [[]];
_shells({ "__tests__/tags/b.marko": "^__tests__/tags/b.marko,<i></i>" });
var b_default = _template("__tests__/tags/b.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<i></i>");
	const $return = input.content;
	return $return;
});

// tags/wrap.marko
const $template$2 = "<!><!><!><!>";
const $walks$2 = "b1b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b1b%;<!><!><!><!>",
	"__tests__/tags/wrap.marko/shell#3": "__tests__/tags/wrap.marko/shell#3;b%;<!><!><!>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_first__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_first = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2), $fg__input_visible = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $inputfirstAB_scope = _peek_scope_id();
	let item = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.first ? a_default : b_default, { content: input.content }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/tags/wrap.marko/var/item#0");
	_var($scope0_id, "#scopeOffset/1", $inputfirstAB_scope, "__tests__/tags/wrap.marko/var/item#0");
	_if(() => {
		if (item !== true && input.visible) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", item, {}, 8);
			_scope($scope1_id, {}, "__tests__/tags/wrap.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, 1, 1, 0, 0, ["__tests__/tags/wrap.marko/shell#3"], (_return_source(item) | _updates_from($scope0_reason, 3)) << 1, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_first+input_content#1", (($fg__input_first ? " input_first" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 0);
	!_client_guard($scope0_reason, 3) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_visible+item#2", $fg__input_visible && "input_visible");
	_scope($scope0_id, {
		input_first: _write_if($scope0_reason, 2) && $ui__input_first__OR__input_content && input.first,
		input_content: _write_if($scope0_reason, 1) && $ui__input_first__OR__input_content && input.content,
		input_visible: input.visible,
		item: _write_if($scope0_reason, 3) && item
	}, "__tests__/tags/wrap.marko", 0, {
		input_first: ["input.first"],
		input_content: ["input.content"],
		input_visible: ["input.visible"],
		item: "3:25"
	}) || ($fg__input_first && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_first", input.first, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)), $fg__input_visible && _patch_write($scope0_id, "PatchMarkedWrite:input_visible", input.visible, !_server_guard($scope0_reason, 3)));
});

// tags/host.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$2);
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/host.marko/content#0": "__tests__/tags/host.marko/content#0",
	"__tests__/tags/host.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)($walks$2)};${((_w0) => `<!>${_w0}<!>`)($template$2)}`]
});
var host_default = _template("__tests__/tags/host.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $uf__input_first = _updates_from($scope0_reason, 2), $ui__input_first = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = new Set();
	const Item = { content: _content_resume("__tests__/tags/host.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<button>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</button>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/host.marko/subscribe/input_label#1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/host.marko", "1:2"), $cg__input_label && "__tests__/tags/host.marko/subscribe/input_label#1", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label) && _patch_subscribers($scope0_id, "__tests__/tags/host.marko/subscribers/input_label#2", "input_label"), { input_label: input.label })]) };
	_set_scope_reason($uf__input_first << 1 | $uf__input_first << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({
		content: Item,
		first: input.first,
		visible: true
	});
	_patch_child_end();
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 2) && ($ui__input_first || _unfilled_if($scope0_reason, 1)) && input.label,
		"ClosureScopes:input_label/6": _write_if($scope0_reason, 1) && $input_label__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/host.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 1) && $ui__input_first && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/host.marko/subscribers/input_label#2", "input_label");
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $fg__input_first = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 3) << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			host_default({
				label: input.label,
				first: input.first
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#1");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_first#2");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 1);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#1", "input_label");
	$fg__input_first && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_first#2", "input_first");
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		input_first: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.first
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_first: ["input.first"]
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)), $fg__input_first && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_first", input.first, !_server_guard($scope0_reason, 3)));
}, 1);
