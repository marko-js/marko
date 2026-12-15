// template.marko
_shells({ a: "a !;b%;<output id=out></output><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_on = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = 1;
	_html("<output id=out></output>");
	const Show = { content: _content_resume("a1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}<pre></pre>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a2");
		_scope($scope1_id, { e: fn });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, {
		fn: _resume_scoped(() => {
			document.getElementById("out").textContent = "v:" + input.title;
		}, "a0", $scope0_id),
		n
	});
	_patch_write($scope0_id, "wg", Show, 1);
	_patch_render($scope0_id, "a3", (($fg__input_on ? " d" : "") + ($fg__input_title ? " e" : "")).slice(1));
	_patch_let($scope0_id, "a4", n);
	_scope($scope0_id, {
		d: input.on,
		e: input.title,
		f: _write_if($scope0_reason, 0) && n,
		g: Show
	}) || ($fg__input_on && _patch_write($scope0_id, "xd", input.on, !_server_guard($scope0_reason, 1)), $fg__input_title && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 2)));
}, 1);
