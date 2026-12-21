// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1 !a0; D l%b%;<button> </button><!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 0), $sg__input_items = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
		$fg__input_items && _patch_write($scope1_id, "xj", item?.x, !$sg__input_items);
		let open = true;
		_html(`<button>${_text_mark($scope1_id, "b", item.id, $wg__input_items, $scope0_reason, 0)}</button>${_el_mark($scope1_id, "a")}`);
		const { id: $id, ...rest } = item || {};
		$fg__input_items && _patch_write($scope1_id, "xi", rest, !$sg__input_items);
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", item.id + ":" + Object.keys(rest).join("+"), $wg__input_items)}</p>`);
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "a3");
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "c", 1, 1, 0, 0, 1);
		const { x: $x, ...$rest } = item || {};
		$fg__input_items && _patch_write($scope1_id, "xk", $rest, !$sg__input_items);
		_if(() => {}, $scope1_id, "d", 1, 1, 0, 0, 1);
		_script($scope1_id, "a0");
		$fg__input_items && _patch_render($scope1_id, "a3", "i");
		$fg__input_items && _patch_render($scope1_id, "a4", "j");
		$fg__input_items && _patch_render($scope1_id, "a5", "k");
		_patch_let($scope1_id, "a2", open);
		_scope($scope1_id, {
			M: item?.id,
			h: open,
			i: rest,
			j: item?.x,
			k: $rest
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
