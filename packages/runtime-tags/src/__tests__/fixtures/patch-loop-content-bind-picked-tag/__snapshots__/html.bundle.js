// tags/list.marko
_shells({
	b: "b !b0; b%;<button>toggle</button><!><!>",
	b2: "b2 b3;b%;<!><!><!>"
});
var list_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_for_of(input.item, (item) => {
		const $scope1_id = _scope_id(), $fg__input_item = _filled_guard($scope0_reason, 0);
		$fg__input_item && _patch_write($scope1_id, "xd", item?.content, !_server_guard($scope0_reason, 0));
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 0) ? 0 : item.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "b4");
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "a");
		$fg__input_item && _patch_render($scope1_id, "b4", "d");
		_scope($scope1_id, {
			d: item?.content,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "b", 1, 1, 1, 0, 0, "b2", $scope0_reason, 0);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, { f: open });
});

// tags/plain.marko
_shells({ c: "c,<p>plain</p>" });
var plain_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>plain</p>");
});

// template.marko
_shells({
	a0: "a0",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_plain__OR__input_labels = _unfilled_if($scope0_reason, 0), $fg__input_plain = _filled_guard($scope0_reason, 1), $fg__input_labels = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $item;
	forOf(input.labels, (label) => $item = attrTags($item, { content: _content_resume("a0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", label, 1, 4, 0)}</em>`);
		_scope($scope1_id, {});
	}, $scope0_id, () => [{ 1: label }]) }));
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.plain ? plain_default : list_default, { item: $item }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "a1", (($fg__input_plain ? " d" : "") + ($fg__input_labels ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_plain__OR__input_labels && input.plain,
		e: _write_if($scope0_reason, 1) && $ui__input_plain__OR__input_labels && input.labels
	}) || ($fg__input_plain && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.plain, !_server_guard($scope0_reason, 1)), $fg__input_labels && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.labels, !_server_guard($scope0_reason, 2)));
}, 1);
