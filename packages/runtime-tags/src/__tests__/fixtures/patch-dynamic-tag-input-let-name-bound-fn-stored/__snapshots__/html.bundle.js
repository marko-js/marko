// template.marko
_shells({ a: "a !;b%;<output id=out></output><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	let Tag = { content: _content_resume("a1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}<pre></pre>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a2");
		_scope($scope1_id, { e: fn });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : Tag, { fn: _resume_scoped(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "a0", $scope0_id) });
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3", $fg__input_title && "d");
	_patch_let($scope0_id, "a4", Tag);
	_scope($scope0_id, {
		d: input.title,
		f: _write_if($scope0_reason, 0) && Tag
	}) || $fg__input_title && _patch_write($scope0_id, "xd", input.title, !_server_guard($scope0_reason, 0));
}, 1);
