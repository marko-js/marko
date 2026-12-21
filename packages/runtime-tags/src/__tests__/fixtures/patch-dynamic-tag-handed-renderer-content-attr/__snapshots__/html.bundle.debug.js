// tags/card.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/card.marko": "__tests__/tags/card.marko;b%;<!><!><!>",
	"__tests__/tags/card.marko/shell#0": "__tests__/tags/card.marko/shell#0;b%;<!><!><!>"
});
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_c = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.c, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input_c#1");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/tags/card.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/card.marko/shell#0"], $scope0_reason, 1);
	$fg__input_c && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_c#1", "input_c");
	_scope($scope0_id, { input_c: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.c }, "__tests__/tags/card.marko", 0, { input_c: ["input.c"] }) || $fg__input_c && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_c", input.c, !_server_guard($scope0_reason, 2));
});

// tags/one.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/one.marko": "__tests__/tags/one.marko;b%;<!><!><!>" });
var one_default = _template("__tests__/tags/one.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_Tag__OR__input_content__OR__input_show = _unfilled_if($scope0_reason, 3), $fg__input_Tag = _filled_guard($scope0_reason, 4), $fg__input_content = _filled_guard($scope0_reason, 5), $fg__input_show = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.Tag, {
		c: input.content,
		show: input.show
	}, 1, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3, 0, 4);
	(!_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5) || !_client_guard($scope0_reason, 6)) && _patch_render($scope0_id, "__tests__/tags/one.marko/setup/input_Tag+input_content+input_show#0", (($fg__input_Tag ? " input_Tag" : "") + ($fg__input_content ? " input_content" : "") + ($fg__input_show ? " input_show" : "")).slice(1), $scope0_reason, 3);
	_scope($scope0_id, {
		input_Tag: _write_if($scope0_reason, 2) && $ui__input_Tag__OR__input_content__OR__input_show && input.Tag,
		input_content: _write_if($scope0_reason, 1) && $ui__input_Tag__OR__input_content__OR__input_show && input.content,
		input_show: _write_if($scope0_reason, 0) && $ui__input_Tag__OR__input_content__OR__input_show && input.show
	}, "__tests__/tags/one.marko", 0, {
		input_Tag: ["input.Tag"],
		input_content: ["input.content"],
		input_show: ["input.show"]
	}) || ($fg__input_Tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_Tag", input.Tag, !_server_guard($scope0_reason, 4)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 5)), $fg__input_show && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 6)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0;b%;A<!>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_y = _client_guard($scope0_reason, 2), $wg__input_y = _write_guard($scope0_reason, 2), $uf__input_x = _updates_from($scope0_reason, 1), $ui__input_x = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_y__closures = new Set();
	_set_scope_reason($uf__input_x << 3 | $uf__input_x << 5 | $uf__input_x << 7 | $uf__input_x << 13);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	one_default({
		Tag: card_default,
		show: input.x === 1,
		content: _content_resume("__tests__/template.marko/content#0", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`A${_text_mark($scope1_id, "#text/0", input.y, $wg__input_y * 2, $scope0_reason, 2)}`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_y#1", $cg__input_y);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_y__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), $cg__input_y && "__tests__/template.marko/subscribe/input_y#1", $wg__input_y);
			$wg__input_y || _resume_branch($scope1_id);
		}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_y", input.y) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_y#2", "input_y"), { input_y: input.y })])
	});
	_patch_child_end();
	_scope($scope0_id, {
		input_y: _write_if($scope0_reason, 1) && ($ui__input_x || _unfilled_if($scope0_reason, 2)) && input.y,
		"ClosureScopes:input_y/5": _write_if($scope0_reason, 2) && $input_y__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_y: ["input.y"] }) || _filled_guard($scope0_reason, 2) && $ui__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_y", input.y, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_y#2", "input_y");
}, 1);
