// template.marko
_shells({
	a2: "a2",
	a: "a !a6;b%b D ;<!><!><button> </button>",
	a3: "a3;b%;<!><!><!>",
	a1: "a1;D ;<span> </span>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_rows = _server_guard($scope0_reason, 0), $cg__input_rows = _client_guard($scope0_reason, 0), $wg__input_rows = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let read = "none";
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $ui__input_rows = _unfilled_if($scope0_reason, 0);
		const $Items_content__subscribers = /* @__PURE__ */ new Set();
		const $for_content__row_items__closures = /* @__PURE__ */ new Set();
		const Items = { content: _content_resume("a2", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_for_of(row.items, (item) => {
				const $scope3_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 0);
				$fg__input_rows && _patch_write($scope3_id, "xd", item?.label, !$sg__input_rows);
				const label = _bind_resume(() => row.id + ":" + item.label, "a0", $scope3_id);
				$fg__input_rows && _patch_write($scope3_id, "xf", label, !$sg__input_rows);
				_html(`<span>${_text_mark($scope3_id, "a", item.label, $wg__input_rows, $scope0_reason, 0)}</span>`);
				_scope($scope3_id, {
					d: item?.label,
					f: label,
					_: _scope_with_id($scope2_id)
				});
			}, "id", $scope2_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 0);
			$cg__input_rows && _patch_render($scope2_id, "a4");
			_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_items__closures, _subscribe($Items_content__subscribers, _scope($scope2_id, { _: _scope_with_id($scope1_id) })), $cg__input_rows && "a4");
		}, $scope1_id) };
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 0) ? 0 : row.items.length > 0 && Items, {}, 2, 0, 0, $wg__input_rows, $scope0_reason, 0);
		$ui__input_rows && _patch_write($scope1_id, "wg", Items, 1);
		$cg__input_rows && _patch_render($scope1_id, "a5");
		_scope($scope1_id, {
			M: row?.id,
			g: $ui__input_rows && Items,
			B2: $Items_content__subscribers,
			i: _write_if($scope0_reason, 0) && $for_content__row_items__closures
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "c", read, 1, 0, 0)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a6");
	_scope($scope0_id, {});
}, 1);
