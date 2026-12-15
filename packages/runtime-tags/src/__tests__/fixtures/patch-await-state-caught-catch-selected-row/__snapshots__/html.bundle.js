// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a2",
	"a4"
]], ["a10"]];
_shells({
	a2: "a2;D ;<p> </p>",
	a3: "a3;b%;<!><!><!>",
	a4: [[[["Pa", "a3"], "a6"]]],
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	a1: "a1; D ;<i> </i>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 2), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 3), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "a", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope4_id, "a7");
		_unfilled_if($scope0_reason, 3) && $cg__input_fail && _patch_subscribe($scope4_id, "a8");
		_patch_render($scope4_id, "a9", ((_filled_guard($scope0_reason, 2) ? " ^g" : "") + (_filled_guard($scope0_reason, 3) ? " ^h" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope4_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Ck: $wi__input_label && 1
		}), $cg__input_label && "a7", $wg__input_label__OR__input_fail), $cg__input_fail && "a8", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope4_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_for_of([{ id: "L" }, { id: "M" }], (row) => {
				const $scope3_id = _scope_id();
				_html(`<i${_attr("data-k", row.id, $scope3_id, "a", 0, 0)}${_attr_class_items("", { on: input.label === row.id }, $scope3_id, "a", $scope0_reason, 2)}>${_text_mark($scope3_id, "b", input.label === row.id ? "on" : "off", $wg__input_label, $scope0_reason, 2)}</i>${_el_mark($scope3_id, "a", $wg__input_label)}`);
				$cg__input_label && _patch_render($scope3_id, "a0");
				_scope($scope3_id, {
					M: _unfilled_if($scope0_reason, 2) && row?.id,
					_: $wi__input_label && _scope_with_id($scope2_id)
				});
			}, "id", $scope2_id, "a", 1, 1, 1, 0, 0, "a1", 0, 0);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a5");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a5");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a6", 0);
		_resume_branch($scope1_id);
	}, 0, "a4");
	_script($scope0_id, "a10");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a12", p);
	_patch_let($scope0_id, "a13", resolve);
	_scope($scope0_id, {
		g: input.label,
		h: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		i: p,
		j: resolve,
		k: $wi__input_label && $input_label__closures,
		m: $p__closures,
		l: _write_if($scope0_reason, 3) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a11", "g"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.fail, !_server_guard($scope0_reason, 3)));
}, 1);
