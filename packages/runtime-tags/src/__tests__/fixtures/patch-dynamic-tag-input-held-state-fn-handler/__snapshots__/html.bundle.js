// template.marko
_shells({ a: "a !;b%;<output id=out></output><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 1), $fg__input_tag = _filled_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	let count = 0;
	const inc = _resume_scoped(() => {
		count++;
		document.getElementById("out").textContent = "v:" + count;
	}, "a0", $scope0_id);
	_html("<output id=out></output>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.tag, { onClick: inc }, 0, _content_resume("a1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(_text_mark($scope1_id, "a", input.title, $wg__input_title * 2));
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a2");
		_subscribe($wi__input_title && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", $wg__input_title);
	}, $scope0_id));
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a4", $fg__input_tag && "d");
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, {
		d: input.tag,
		e: input.title,
		f: count,
		g: _write_if($scope0_reason, 0) && inc,
		i: $wi__input_title && $input_title__closures
	}) || ($fg__input_tag && _patch_write($scope0_id, "xd", input.tag, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a3", "e"));
}, 1);
