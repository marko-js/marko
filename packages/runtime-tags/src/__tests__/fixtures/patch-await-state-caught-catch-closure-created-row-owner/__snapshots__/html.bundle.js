// template.marko
function boom(msg) {
	throw new Error(msg);
}
_shells({
	a6: "a6;D ;<p> </p>",
	a7: "a7;D%c%;<b><!>:<!></b>",
	a3: [[[["Pa", "a7"], "a1"]]],
	a: "a !a8; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	a5: [[[[
		"Ta",
		"a6",
		"a3"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 1), $wg__input_items = _write_guard($scope0_reason, 1), $wi__input_items = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $for_content__item_label__closures = /* @__PURE__ */ new Set();
		const $for_content__item_fail__closures = /* @__PURE__ */ new Set();
		_filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "xd", item?.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope1_id, "a4", "d");
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "a", item.fail ? boom("x") : "ok", $wg__input_items, $scope0_reason, 1)}</p>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope4_id, "a2", $cg__input_items);
			_subscribe(_unfilled_if($scope0_reason, 1) && $for_content__item_fail__closures, _scope($scope4_id, { _: $wi__input_items && _scope_with_id($scope1_id) }), $cg__input_items && "a2", $wg__input_items);
			$wg__input_items || _resume_branch($scope4_id);
		}, void 0, (err) => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", p, (x) => {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", item.label, $wg__input_items, $scope0_reason, 1)}:${_text_mark($scope3_id, "b", x, 2)}</b>`);
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "a0", $cg__input_items);
				_subscribe(_unfilled_if($scope0_reason, 1) && $for_content__item_label__closures, _scope($scope3_id, {}), $cg__input_items && "a0");
			}, 1, 1);
			_subscribe($p__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a1", 0);
			_resume_branch($scope2_id);
		}, 0, "a3");
		_scope($scope1_id, {
			d: item?.label,
			_: _scope_with_id($scope0_id),
			k: $wi__input_items && $for_content__item_label__closures,
			l: $wi__input_items && _unfilled_if($scope0_reason, 1) && $for_content__item_fail__closures
		});
	}, 0, $scope0_id, "c", 1, 1, 1, 0, 0, "a5", $scope0_reason, 1);
	_script($scope0_id, "a8");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a9", p);
	_patch_let($scope0_id, "a10", resolve);
	_scope($scope0_id, {
		h: p,
		i: resolve,
		j: $p__closures
	});
}, 1);
