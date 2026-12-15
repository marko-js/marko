// template.marko
_shells({
	a1: "a1",
	a: "a;b%bD ;<!><!><p> </p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 2));
	const Show = { content: _content_resume("a1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_patch_write($scope1_id, "xd", fn);
		_html(`<button>call</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a2", 1, 1);
		_scope($scope1_id, { d: fn });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.tag, {
		view: Show,
		fn: _bind_resume(() => {
			document.title = input.title;
		}, "a0", $scope0_id)
	}, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	_html(`<p>${_text_mark($scope0_id, "b", input.title, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p>`);
	$ui__input_tag__OR__input_title && _patch_write($scope0_id, "wg", Show, 1);
	_patch_render($scope0_id, "a3", (($fg__input_tag ? " e" : "") + ($fg__input_title ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && $ui__input_tag__OR__input_title && input.tag,
		f: input.title,
		g: $ui__input_tag__OR__input_title && Show
	}) || $fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.tag, !_server_guard($scope0_reason, 1));
}, 1);
