// template.marko
const $setup = [[[
	"Tc",
	"a5",
	"",
	"a2"
]], ["a0"]];
_shells({
	a7: "a7;D%;<div><!> done</div>",
	a5: "a5; ;<section></section>",
	a: [$setup, "; D l%;<button> </button><!><!>"],
	a6: [[[["Pa", "a7"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_for_of(input.items, (item) => {
			const $scope3_id = _scope_id();
			const $for_content__item_msg__closures = /* @__PURE__ */ new Set();
			_await($scope3_id, "a", item.promise, () => {
				const $scope4_id = _scope_id();
				_html(`<div>${_text_mark($scope4_id, "a", item.msg, $wg__input_items, $scope0_reason, 0)} done</div>`);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "a3", $cg__input_items);
				_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__item_msg__closures, _scope($scope4_id, {}), $cg__input_items && "a3", $wg__input_items);
				$wg__input_items || _resume_branch($scope4_id);
			}, 1, 0, 0, $scope0_reason, 0);
			$wi__input_items && _scope($scope3_id, { i: _unfilled_if($scope0_reason, 0) && $for_content__item_msg__closures });
		}, "id", $scope1_id, "a", 1, 1, 1, 0, 0, "a6", $scope0_reason, 0);
		_html(`</section>${_el_mark($scope1_id, "a")}`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_items__closures, _scope($scope1_id, { _: $wi__input_items && _scope_with_id($scope0_id) }), $cg__input_items && "a1");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a2");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		g: count,
		h: $wi__input_items && _unfilled_if($scope0_reason, 0) && $input_items__closures
	});
}, 1);
