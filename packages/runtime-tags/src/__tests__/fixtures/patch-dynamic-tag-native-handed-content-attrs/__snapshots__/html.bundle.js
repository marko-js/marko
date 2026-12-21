// tags/holder.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__input_href__OR__input_content = _unfilled_if($scope0_reason, 3), $fg__input_as = _filled_guard($scope0_reason, 4), $fg__input_href = _filled_guard($scope0_reason, 5), $fg__input_content = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 3) ? 0 : input.as || "a", {
		href: input.href,
		content: input.content
	}, 1, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
	(!_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5) || !_client_guard($scope0_reason, 6)) && _patch_render($scope0_id, "b0", (($fg__input_as ? " d" : "") + ($fg__input_href ? " e" : "") + ($fg__input_content ? " f" : "")).slice(1), $scope0_reason, 3);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_as__OR__input_href__OR__input_content && input.as,
		e: _write_if($scope0_reason, 1) && $ui__input_as__OR__input_href__OR__input_content && input.href,
		f: _write_if($scope0_reason, 0) && $ui__input_as__OR__input_href__OR__input_content && input.content
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.as, !_server_guard($scope0_reason, 4)), $fg__input_href && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.href, !_server_guard($scope0_reason, 5)), $fg__input_content && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.content, !_server_guard($scope0_reason, 6)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0,<p>body</p>",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_href = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_href << 1 | $uf__input_href << 5 | $uf__input_href << 7 | $uf__input_href << 11);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	holder_default({
		href: input.href,
		content: _content_resume("a0", () => {
			_scope_reason();
			_scope_id();
			_html("<p>body</p>");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
