// template.marko
function boom() {
	throw new Error("boom");
}
_shells({
	a3: "a3",
	a4: "a4 !a0; D%b%;<button><!><!></button>",
	a: "a;b%;<!><!><!>",
	a5: [[[[
		"Ta",
		"a4",
		"a3"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $for_content__item_fail__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			let n = 0;
			_html(`<button>${_text_mark($scope2_id, "b", item.fail ? boom() : item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)}${_text_mark($scope2_id, "c", "", 2)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "a0");
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a1", $cg__input_items);
			_patch_let($scope2_id, "a2", n);
			_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__item_fail__closures, _scope($scope2_id, {
				e: n,
				_: $wi__input_items && _scope_with_id($scope1_id)
			}), $cg__input_items && "a1");
		}, void 0, (err) => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
			_scope($scope3_id, {});
		}, 0, "a3", "a4");
		$wi__input_items && _scope($scope1_id, { f: _unfilled_if($scope0_reason, 0) && $for_content__item_fail__closures });
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a5", $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
