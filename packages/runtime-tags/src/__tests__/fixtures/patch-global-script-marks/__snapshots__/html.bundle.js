// template.marko
_shells({ a: "a !a2;E lD lD lD lD lD lD lD lD lD lD lD lD lD ;<main><p> </p><p> </p><p> </p><p> </p><p> </p><p> </p><p> </p><p> </p><p> </p><p> </p><p> </p><p> </p><p> </p><h1> </h1></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_v = _write_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 12);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<main><p>${_text_mark($scope0_id, "a", input.v1, $wg__input_v, $scope0_reason, 0)}</p><p>${_text_mark($scope0_id, "b", input.v2, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p><p>${_text_mark($scope0_id, "c", input.v3, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p><p>${_text_mark($scope0_id, "d", input.v4, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</p><p>${_text_mark($scope0_id, "e", input.v5, _write_guard($scope0_reason, 4), $scope0_reason, 4)}</p><p>${_text_mark($scope0_id, "f", input.v6, _write_guard($scope0_reason, 5), $scope0_reason, 5)}</p><p>${_text_mark($scope0_id, "g", input.v7, _write_guard($scope0_reason, 6), $scope0_reason, 6)}</p><p>${_text_mark($scope0_id, "h", input.v8, _write_guard($scope0_reason, 7), $scope0_reason, 7)}</p><p>${_text_mark($scope0_id, "i", input.v9, _write_guard($scope0_reason, 8), $scope0_reason, 8)}</p><p>${_text_mark($scope0_id, "j", input.v10, _write_guard($scope0_reason, 9), $scope0_reason, 9)}</p><p>${_text_mark($scope0_id, "k", input.v11, _write_guard($scope0_reason, 10), $scope0_reason, 10)}</p><p>${_text_mark($scope0_id, "l", input.v12, _write_guard($scope0_reason, 11), $scope0_reason, 11)}</p><p>${_text_mark($scope0_id, "m", input.v1, $wg__input_v, $scope0_reason, 0)}</p><h1>${_text_mark($scope0_id, "n", $global$1.brand, 1, 4, 0)}</h1></main>`);
	_fill_global_subscribe("a0", $scope0_id);
	_script($scope0_id, "a1", 1, $fg__input_label);
	_script($scope0_id, "a2");
	_scope($scope0_id, { a2: input.label }) || $fg__input_label && _patch_write($scope0_id, "xa2", input.label, !_server_guard($scope0_reason, 12));
}, 1);
