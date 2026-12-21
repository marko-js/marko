// template.marko
_shells({
	a1: "a1",
	a: "a; b%;<output id=out></output><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<output id=out></output>${_el_mark($scope0_id, "a")}`);
	const Show = { content: _content_resume("a1", ({ fn, title }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_patch_write($scope1_id, "xe", fn);
		_patch_write($scope1_id, "xf", title);
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}<pre></pre>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a2", 1, 1);
		_scope($scope1_id, {
			e: fn,
			f: title
		});
	}, $scope0_id) };
	const f = _resume_scoped(() => {
		((out) => out())(_el_read_error).textContent = "v";
	}, "a0", $scope0_id);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, {
		fn: f,
		title: input.title
	}, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	$ui__input_on__OR__input_title && _patch_write($scope0_id, "wg", Show, 1);
	$ui__input_on__OR__input_title && _patch_write($scope0_id, "wh", f, 1);
	_patch_render($scope0_id, "a3", (($fg__input_on ? " e" : "") + ($fg__input_title ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && $ui__input_on__OR__input_title && input.on,
		f: _write_if($scope0_reason, 1) && $ui__input_on__OR__input_title && input.title,
		g: $ui__input_on__OR__input_title && Show,
		h: $ui__input_on__OR__input_title && f
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.on, !_server_guard($scope0_reason, 1)), $fg__input_title && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 2)));
}, 1);
