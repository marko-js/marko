// template.marko
_shells({
	a2: "a2;D%c%;<b><!>:<!></b>",
	a: "a !a3; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	a1: [[[["Pa", "a2"], "a6"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 1), $wi__input_items = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $for_content__item_label__closures = /* @__PURE__ */ new Set();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", item.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}:${_text_mark($scope2_id, "b", x, 2)}</b>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a0", $cg__input_items);
			_subscribe(_unfilled_if($scope0_reason, 1) && $for_content__item_label__closures, _scope($scope2_id, {}), $cg__input_items && "a0");
		}, 1, 1);
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			k: $wi__input_items && _unfilled_if($scope0_reason, 1) && $for_content__item_label__closures
		});
	}, "id", $scope0_id, "c", 1, 1, 1, 0, 0, "a1", $scope0_reason, 1);
	_script($scope0_id, "a3");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a4", p);
	_patch_let($scope0_id, "a5", resolve);
	_scope($scope0_id, {
		h: $wi__input_items && p,
		i: resolve
	});
}, 1);
