// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/holder.marko": "__tests__/tags/holder.marko;b%;<!><!><!>" });
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__input_href__OR__input_content = _unfilled_if($scope0_reason, 3), $fg__input_as = _filled_guard($scope0_reason, 4), $fg__input_href = _filled_guard($scope0_reason, 5), $fg__input_content = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.as || "a", {
		href: input.href,
		content: input.content
	}, 1, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
	(!_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5) || !_client_guard($scope0_reason, 6)) && _patch_render($scope0_id, "__tests__/tags/holder.marko/setup/input_as+input_href+input_content#0", (($fg__input_as ? " input_as" : "") + ($fg__input_href ? " input_href" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 3);
	_scope($scope0_id, {
		input_as: _write_if($scope0_reason, 2) && $ui__input_as__OR__input_href__OR__input_content && input.as,
		input_href: _write_if($scope0_reason, 1) && $ui__input_as__OR__input_href__OR__input_content && input.href,
		input_content: _write_if($scope0_reason, 0) && $ui__input_as__OR__input_href__OR__input_content && input.content
	}, "__tests__/tags/holder.marko", 0, {
		input_as: ["input.as"],
		input_href: ["input.href"],
		input_content: ["input.content"]
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_as", input.as, !_server_guard($scope0_reason, 4)), $fg__input_href && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_href", input.href, !_server_guard($scope0_reason, 5)), $fg__input_content && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 6)));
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
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0,<p>body</p>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_href = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_href << 1 | $uf__input_href << 5 | $uf__input_href << 7 | $uf__input_href << 11);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({
		href: input.href,
		content: _content_resume("__tests__/template.marko/content#0", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html("<p>body</p>");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
