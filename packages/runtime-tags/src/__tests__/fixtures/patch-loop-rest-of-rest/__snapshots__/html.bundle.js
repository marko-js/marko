// template.marko
_shells({
	a: "a;b%b%;<!><!><!><!>",
	a2: "a2 !a0; D l%;<button> </button><!><!>",
	a8: "a8 !a1; D l%;<button> </button><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_items = _server_guard($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0), $wg__input_pairs = _write_guard($scope0_reason, 1), $sg__input_pairs = _server_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, ({ id, ...item }) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
		$fg__input_items && _patch_write($scope1_id, "xj", item.x, !$sg__input_items);
		let open = true;
		const { name, ...details } = item;
		$fg__input_items && _patch_write($scope1_id, "xh", name, !$sg__input_items);
		$fg__input_items && _patch_write($scope1_id, "xi", details, !$sg__input_items);
		_html(`<button>${_text_mark($scope1_id, "b", id, $wg__input_items, $scope0_reason, 0)}</button>${_el_mark($scope1_id, "a")}`);
		const { id: $id, name: $name, x: $x, ...others } = item;
		$fg__input_items && _patch_write($scope1_id, "xk", others, !$sg__input_items);
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", name + item.x + ":" + Object.keys(details).join("+") + ":" + Object.keys(others).join("+"), $wg__input_items)}</p>`);
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "c", 1, 1, 0, 0, 1);
		_script($scope1_id, "a0");
		$fg__input_items && _patch_render($scope1_id, "a4", "h");
		$fg__input_items && _patch_render($scope1_id, "a5", "i");
		$fg__input_items && _patch_render($scope1_id, "a6", "j");
		$fg__input_items && _patch_render($scope1_id, "a7", "k");
		_patch_let($scope1_id, "a3", open);
		_scope($scope1_id, {
			g: open,
			h: name,
			i: details,
			j: item.x,
			k: others
		});
	}, (item) => item.id, $scope0_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
	_for_of(input.pairs, ([first, ...pair]) => {
		const $scope3_id = _scope_id(), $fg__input_pairs = _filled_guard($scope0_reason, 1);
		$fg__input_pairs && _patch_write($scope3_id, "xh", pair[0], !$sg__input_pairs);
		let open = true;
		_html(`<button>${_text_mark($scope3_id, "b", first, $wg__input_pairs, $scope0_reason, 1)}</button>${_el_mark($scope3_id, "a")}`);
		const [, ...tail] = pair;
		$fg__input_pairs && _patch_write($scope3_id, "xi", tail, !$sg__input_pairs);
		_if(() => {
			{
				const $scope4_id = _scope_id();
				_html(`<p>${_text_mark($scope4_id, "a", pair[0] + ":" + tail.join("+"), $wg__input_pairs)}</p>`);
				_scope($scope4_id, {});
				return 0;
			}
		}, $scope3_id, "c", 1, 1, 0, 0, 1);
		_script($scope3_id, "a1");
		$fg__input_pairs && _patch_render($scope3_id, "a10", "h");
		$fg__input_pairs && _patch_render($scope3_id, "a11", "i");
		_patch_let($scope3_id, "a9", open);
		_scope($scope3_id, {
			g: open,
			h: pair[0],
			i: tail
		});
	}, 0, $scope0_id, "b", 1, 1, 1, 0, 0, "a8", $scope0_reason, 1);
	_scope($scope0_id, {});
}, 1);
