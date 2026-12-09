// template.marko
_shells({ a: "a !a1;D b ;<main><ul></ul><button>+</button></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_note = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let pairs = { a: 1 };
	_html("<main><ul>");
	_for_in(pairs, (k, v) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_escape(k)}=${_text_mark($scope1_id, "b", v, 2)} (${_text_mark($scope1_id, "c", input.note, _write_guard($scope0_reason, 0) * 2)})</li>`);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a0");
		_scope($scope1_id, {});
	}, 0, $scope0_id, "a", 1, 1, 1, "</ul>", 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a1");
	$fg__input_note && _patch_render($scope0_id, "a0", "e");
	_patch_let($scope0_id, "a2", pairs);
	_scope($scope0_id, {
		e: input.note,
		f: pairs
	}) || $fg__input_note && _patch_write($scope0_id, "xe", input.note, !_server_guard($scope0_reason, 0));
}, 1);
