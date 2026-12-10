// template.marko
_shells({
	a2: "a2;b%;<!><!><!>",
	a0: "a0,<b>R</b>",
	a: "a;b%;<!><!><!>",
	a1: "a1;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Row = { content: _content_resume("a0", () => {
		_scope_id();
		_scope_reason();
		_html("<b>R</b>");
	}, $scope0_id) };
	const Box = { content: _content_resume("a2", ({ show, content }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "a", content, {}, 2, 0, 0, _write_guard($scope2_reason, 2));
				_write_if($scope2_reason, 0) && _scope($scope3_id, { _: _write_if($scope2_reason, 2) && _scope_with_id($scope2_id) });
				return 0;
			}
		}, $scope2_id, "a", 1, _write_guard($scope2_reason, 1), 1, 0, 0, ["a1"]);
		_write_if($scope2_reason, 1) && _scope($scope2_id, { e: _unfilled_if($scope2_reason, 1) && content });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : Box, {
		show: input.show,
		content: Row
	}, 9, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 0, 0);
	$ui__input_show && _patch_write($scope0_id, "we", Row, 1);
	$ui__input_show && _patch_write($scope0_id, "wf", Box, 1);
	_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3");
	_scope($scope0_id, {
		e: $ui__input_show && Row,
		f: $ui__input_show && Box
	});
}, 1);
