// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b0: "b0",
	b: "b;b%;<!><!><!>"
});
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__attrs = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__attrs = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const { tag, ...attrs } = input;
	_dynamic_tag($scope0_id, "a", tag, attrs, 1, _content_resume("b0", () => {
		_scope_id();
		_scope_reason();
		_html("own");
	}, $scope0_id), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b1", (($fg__input_tag ? " d" : "") + ($fg__attrs ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_tag__OR__attrs && tag,
		e: _write_if($scope0_reason, 1) && $ui__input_tag__OR__attrs && attrs
	}) || ($fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", tag, !_server_guard($scope0_reason, 1)), $fg__attrs && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", attrs, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		tag: input.tag,
		title: input.title,
		content: _content_resume("a0", () => {
			_scope_reason();
			_scope_id();
			_html("caller");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
