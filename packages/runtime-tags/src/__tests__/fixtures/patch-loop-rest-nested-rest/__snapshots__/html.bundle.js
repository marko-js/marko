// template.marko
_shells({
	a: "a;b%b%;<!><!><!><!>",
	a2: "a2 !a0; D l%;<button> </button><!><!>",
	a7: "a7 !a1; D l%;<button> </button><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_items = _server_guard($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, ({ id, ...item }) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
		$fg__input_items && _patch_write($scope1_id, "xj", item.data.x, !$sg__input_items);
		let open = true;
		const { data: { name, ...data } } = item;
		$fg__input_items && _patch_write($scope1_id, "xh", name, !$sg__input_items);
		$fg__input_items && _patch_write($scope1_id, "xi", data, !$sg__input_items);
		_html(`<button>${_text_mark($scope1_id, "b", name, $wg__input_items, $scope0_reason, 0)}</button>${_el_mark($scope1_id, "a")}`);
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", name + data.x + ":" + Object.keys(data).join("+"), $wg__input_items)}</p>`);
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "c", 1, 1, 0, 0, 1);
		_script($scope1_id, "a0");
		$fg__input_items && _patch_render($scope1_id, "a4", "h");
		$fg__input_items && _patch_render($scope1_id, "a5", "i");
		$fg__input_items && _patch_render($scope1_id, "a6", "j");
		_patch_let($scope1_id, "a3", open);
		_scope($scope1_id, {
			f: open,
			h: name,
			i: data,
			j: item.data.x
		});
	}, (item) => item.id, $scope0_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
	_for_of(input.items, ({ id, ...item }) => {
		const $scope3_id = _scope_id(), $fg__input_items2 = _filled_guard($scope0_reason, 0);
		$fg__input_items2 && _patch_write($scope3_id, "xi", item.data.x, !$sg__input_items);
		let open = true;
		const { data: { name } } = item;
		$fg__input_items2 && _patch_write($scope3_id, "xh", name, !$sg__input_items);
		_html(`<button>${_text_mark($scope3_id, "b", name, $wg__input_items, $scope0_reason, 0)}</button>${_el_mark($scope3_id, "a")}`);
		_if(() => {
			{
				const $scope4_id = _scope_id();
				_html(`<p>${_text_mark($scope4_id, "a", name + item.data.x, $wg__input_items)}</p>`);
				_scope($scope4_id, {});
				return 0;
			}
		}, $scope3_id, "c", 1, 1, 0, 0, 1);
		_script($scope3_id, "a1");
		$fg__input_items2 && _patch_render($scope3_id, "a9", "h");
		$fg__input_items2 && _patch_render($scope3_id, "a10", "i");
		_patch_let($scope3_id, "a8", open);
		_scope($scope3_id, {
			f: open,
			h: name,
			i: item.data.x
		});
	}, (item) => item.id, $scope0_id, "b", 1, 1, 1, 0, 0, "a7", $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
