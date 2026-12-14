// template.marko
_shells({ a: "a !;b%bD ;<output id=out></output><!><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_on = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<output id=out></output>");
	const Show = { content: _content_resume("a1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button>call</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a2");
		_scope($scope1_id, { d: fn });
	}, $scope0_id) };
	const inc = _resume_scoped(() => {
		count++;
		document.getElementById("out").textContent = "v:" + count;
	}, "a0", $scope0_id);
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, { fn: inc });
	_html(`<p>${_text_mark($scope0_id, "b", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
	_patch_write($scope0_id, "wh", Show, 1);
	_patch_render($scope0_id, "a3", $fg__input_on && "e");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		e: input.on,
		g: count,
		h: Show,
		i: _write_if($scope0_reason, 0) && inc
	}) || $fg__input_on && _patch_write($scope0_id, "xe", input.on, !_server_guard($scope0_reason, 0));
}, 1);
