// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1;D l%;<p> </p><!><!>",
	a0: "a0; ;<x-probe></x-probe>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 0), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_show = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", item.id, $wg__input_items, $scope0_reason, 0)}</p>`);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_html(`<x-probe${_attr("data-id", item.id, $scope2_id, "a", $scope0_reason, 0)}></x-probe>${_el_mark($scope2_id, "a", $wg__input_items)}`);
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a0"], $scope0_reason, 1);
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a2");
		_scope($scope1_id, {
			M: _unfilled_if($scope0_reason, 1) && item?.id,
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 0);
	$fg__input_show && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a2", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.show }) || $fg__input_show && $ui__input_items && _patch_write($scope0_id, "xe", input.show, !_server_guard($scope0_reason, 1));
}, 1);
