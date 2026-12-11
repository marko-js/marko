// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a4",
	"a6"
]], ["a11"]];
_shells({
	a4: "a4;D ;<p> </p>",
	a5: "a5;D%c%c%;<b><!>:<!>:<!></b>",
	a6: "a6",
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	a3: [[[["Pa", "a5"], "a2"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_items = _client_guard($scope0_reason, 2), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 4), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 3), $wi__input_items = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_items__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "a", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope4_id, "a8");
		_unfilled_if($scope0_reason, 4) && $cg__input_fail && _patch_subscribe($scope4_id, "a9");
		_patch_render($scope4_id, "a10", ((_filled_guard($scope0_reason, 3) ? " ^h" : "") + (_filled_guard($scope0_reason, 4) ? " ^i" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope4_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Cm: $wi__input_label && 1
		}), $cg__input_label && "a8", $wg__input_label__OR__input_fail), $cg__input_fail && "a9", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope4_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_for_of(input.items, (item) => {
			const $scope2_id = _scope_id();
			const $for_content__item__closures = /* @__PURE__ */ new Set();
			_await($scope2_id, "a", p, (x) => {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", item, _write_guard($scope0_reason, 2), $scope0_reason, 2)}:${_text_mark($scope3_id, "b", input.label, _write_guard($scope0_reason, 3) * 2, $scope0_reason, 3)}:${_text_mark($scope3_id, "c", x, 2)}</b>`);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "a0", $cg__input_label);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a1", $cg__input_items);
				_subscribe(_unfilled_if($scope0_reason, 2) && $for_content__item__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope3_id, {}), $cg__input_label && "a0"), $cg__input_items && "a1");
			}, 1, 1);
			_subscribe($p__closures, _scope($scope2_id, {
				_: _scope_with_id($scope1_id),
				p: $wi__input_items && _unfilled_if($scope0_reason, 2) && $for_content__item__closures
			}), "a2", 0);
		}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a7", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_items__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_items && "a7");
	}, 0, "a6");
	_script($scope0_id, "a11");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a14", p);
	_patch_let($scope0_id, "a15", resolve);
	_scope($scope0_id, {
		g: input.items,
		h: input.label,
		i: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		j: p,
		k: resolve,
		m: $wi__input_label && $input_label__closures,
		o: $p__closures,
		l: $wi__input_items && $input_items__closures,
		n: _write_if($scope0_reason, 4) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.items, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a12", "g"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a13", "h"), _filled_guard($scope0_reason, 4) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xi", input.fail, !_server_guard($scope0_reason, 4)));
}, 1);
