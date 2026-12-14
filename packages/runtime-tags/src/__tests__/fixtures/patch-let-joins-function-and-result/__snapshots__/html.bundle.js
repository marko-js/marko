// template.marko
_shells({ a: "a !;D%c%;<p><!> <!></p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_label = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $fg__input_prefix = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const get = () => input.name.toUpperCase();
	let first = get();
	let format = _resume_scoped((value) => input.prefix + value, "a0", $scope0_id);
	_html(`<p>${_text_mark($scope0_id, "a", first + input.label)} ${_text_mark($scope0_id, "b", format(input.label), 2)}</p>`);
	!$cg__input_label && _patch_render($scope0_id, "a1", $fg__input_label && "g");
	!$cg__input_label && _patch_render($scope0_id, "a2", $fg__input_label && "g");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", first);
	$fg__input_prefix && _patch_let($scope0_id, "a4", format);
	_scope($scope0_id, {
		f: input.prefix,
		g: input.label,
		i: $wi__input_label && first,
		k: $wi__input_label && format
	}) || ($fg__input_prefix && _patch_write($scope0_id, "xf", input.prefix, !_server_guard($scope0_reason, 1)), $fg__input_label && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
