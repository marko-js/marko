// tags/tabs.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/tabs.marko": "__tests__/tags/tabs.marko;b%;<!><!><!>" });
var tabs_default = _template("__tests__/tags/tabs.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tab__OR__input_selected = _unfilled_if($scope0_reason, 0), $fg__input_tab = _filled_guard($scope0_reason, 1), $fg__input_selected = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : [...input.tab].find((t) => t.id === input.selected)?.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/tabs.marko/setup/input_tab+input_selected#0", (($fg__input_tab ? " input_tab" : "") + ($fg__input_selected ? " input_selected" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_tab: _write_if($scope0_reason, 2) && $ui__input_tab__OR__input_selected && input.tab,
		input_selected: _write_if($scope0_reason, 1) && $ui__input_tab__OR__input_selected && input.selected
	}, "__tests__/tags/tabs.marko", 0, {
		input_tab: ["input.tab"],
		input_selected: ["input.selected"]
	}) || ($fg__input_tab && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_tab", input.tab, !_server_guard($scope0_reason, 1)), $fg__input_selected && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_selected", input.selected, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=s>s</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3 __tests__/template.marko/subscribe/s#4",
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=s>s</button>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_y = _client_guard($scope0_reason, 2), $wg__input_y = _write_guard($scope0_reason, 2), $uf__input_x = _updates_from($scope0_reason, 1), $ui__input_x = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_y__closures = new Set();
	const $s__closures = new Set();
	let s = 0;
	_html(`<button class=s>s</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason($uf__input_x << 1 | $uf__input_x << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	tabs_default({
		selected: input.x,
		tab: attrTags(attrTag({
			id: 1,
			content: _content_resume("__tests__/template.marko/content#1", () => {
				const $scope1_reason = _scope_reason();
				const $scope1_id = _scope_id();
				_html(`A${_text_mark($scope1_id, "#text/0", input.y, $wg__input_y * 2, $scope0_reason, 2)}`);
				$cg__input_y && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_y#2");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_y__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:4"), $cg__input_y && "__tests__/template.marko/subscribe/input_y#2", $wg__input_y);
				$wg__input_y || _resume_branch($scope1_id);
			}, $scope0_id)
		}), {
			id: 2,
			content: _content_resume("__tests__/template.marko/content#3", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`B${_text_mark($scope2_id, "#text/0", s, 2)}`);
				_subscribe($s__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4"), "__tests__/template.marko/subscribe/s#4");
			}, $scope0_id)
		})
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/s#5", s);
	_scope($scope0_id, {
		input_y: _write_if($scope0_reason, 1) && ($ui__input_x || _unfilled_if($scope0_reason, 2)) && input.y,
		s,
		"ClosureScopes:input_y/7": _write_if($scope0_reason, 2) && $input_y__closures,
		"ClosureScopes:s/8": $s__closures,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_y: ["input.y"],
		s: "1:6"
	}) || _filled_guard($scope0_reason, 2) && $ui__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_y", input.y, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_y#6", "input_y");
}, 1);
