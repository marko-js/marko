// template.marko
const $Row_content__walks = "Db%l";
const $Row_content__template = "<b>R<!></b>";
_shells({
	a0: `a0;${$Row_content__walks};${$Row_content__template}`,
	a: `a;${((_w0) => `b%b/${_w0}&`)($Row_content__walks)};${((_w0) => `<!><!>${_w0}`)($Row_content__template)}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_y = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Row = { content: _content_resume("a0", ({ label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>R${_text_mark($scope1_id, "a", label, _write_guard($scope1_reason, 0) * 2, $scope1_reason, 0)}</b>`);
		_scope($scope1_id, {});
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : Row, { label: input.y }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 0, 0);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 1);
	Row.content({ label: input.y });
	_patch_child_end();
	$ui__input_y && _patch_write($scope0_id, "wf", Row, 1);
	_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1");
	_scope($scope0_id, {
		f: $ui__input_y && Row,
		b: _existing_scope($childScope)
	});
}, 1);
