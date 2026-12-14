// template.marko
const $Row_content__walks = " D l";
const $Row_content__template = "<p> </p>";
_shells({
	a: "a;b%bD%c%;<!><!><output><!> <!></output>",
	a4: `a4 !a>a2;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks)};${$Row_content__template}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	$fg__input_label && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 1));
	let picked = "";
	const Row = { content: _content("a1", ({ item, pick }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<p>${_text_mark($scope2_id, "b", item.text, _write_guard($scope2_reason, 1), $scope2_reason, 1)}</p>${_el_mark($scope2_id, "a")}`);
		_script($scope2_id, "a2");
		_scope($scope2_id, {
			f: item?.id,
			h: pick
		}) || (_filled_guard($scope2_reason, 0) && _patch_write($scope2_id, "xf", item?.id, !_server_guard($scope2_reason, 0)), _filled_guard($scope2_reason, 2) && _patch_write($scope2_id, "xh", pick, !_server_guard($scope2_reason, 2)));
	}, $scope0_id) };
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3 | _updates_from($scope0_reason, 1) << 5);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		Row.content({
			item,
			pick: _bind_resume((id) => {
				picked = id + input.label;
			}, "a0", $scope1_id)
		});
		_patch_child_end();
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a4", $scope0_reason, 0);
	_html(`<output>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)} ${_text_mark($scope0_id, "c", picked, 2, 0, 0)}</output>`);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3", "g");
	_scope($scope0_id, { g: input.label });
}, 1);
