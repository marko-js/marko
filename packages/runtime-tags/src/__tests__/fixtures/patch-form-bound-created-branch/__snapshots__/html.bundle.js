// template.marko
_shells({
	a: "a a7!a5;D b%lD ;<form><input name=q><!></form><p> </p>",
	a4: "a4 a8!a2; b bD ;<input name=detail><input name=copy><span> </span>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_more = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let kept = input.q;
	const $valueChange = _resume_scoped((_new_kept) => kept = _new_kept, "a0", $scope0_id);
	_html(`<form><input${_attr_input_value($scope0_id, "a", kept, $valueChange)} name=q>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.more) {
			const $scope1_id = _scope_id();
			let detail = input.more;
			_html(`<input${_attr_input_value($scope1_id, "a", detail, _resume_scoped((_new_detail) => detail = _new_detail, "a1", $scope1_id), 3, $cg__input_more << 1, 0)} name=detail>${_el_mark($scope1_id, "a")}<input${_attr_input_value($scope1_id, "b", kept, $valueChange)} name=copy>${_el_mark($scope1_id, "b")}<span>${_text_mark($scope1_id, "c", detail, 1, $cg__input_more << 1, 0)}</span>`);
			_script($scope1_id, "a2");
			$cg__input_more && _patch_render($scope1_id, "a3");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a4"], $scope0_reason, 1);
	_html(`</form><p>${_text_mark($scope0_id, "c", kept)}</p>`);
	_script($scope0_id, "a5");
	_patch_write($scope0_id, "wi", $valueChange, 1);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a6", kept);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 1) && kept,
		i: $valueChange
	});
}, 1);
