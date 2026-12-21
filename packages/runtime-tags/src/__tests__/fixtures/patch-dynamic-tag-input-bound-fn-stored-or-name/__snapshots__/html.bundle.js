// template.marko
_shells({
	a1: "a1",
	a: "a;b%;<output id=out></output><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_other__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_other = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 2));
	_html("<output id=out></output>");
	const Show = { content: _content_resume("a1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_patch_write($scope1_id, "xe", fn);
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}<pre></pre>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a2", 1, 1);
		_scope($scope1_id, { e: fn });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.other || Show, { fn: _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "a0", $scope0_id) }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	$ui__input_other__OR__input_title && _patch_write($scope0_id, "wf", Show, 1);
	_patch_render($scope0_id, "a3", (($fg__input_other ? " d" : "") + ($fg__input_title ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_other__OR__input_title && input.other,
		e: input.title,
		f: $ui__input_other__OR__input_title && Show
	}) || $fg__input_other && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.other, !_server_guard($scope0_reason, 1));
}, 1);
