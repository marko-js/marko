// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Td",
	"a14",
	"a7"
]], ["a8"]];
_shells({
	a14: "a14;D ;<p> </p>",
	a15: "a15;D%c%;<b><!>:<!></b>",
	a16: [[[["Pc", "a15"], "a2"]], ";D%c%l%;<i><!>:<!></i><!><!>"],
	a7: [[[["Pa", "a16"], "a3"]]],
	a: [$setup, "; b b b%;<button class=open>pend</button><button class=settle>settle</button><button class=settle2>settle inner</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 2), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 3), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 0), $fg__input_promise = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $p2__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let p2 = input.promise;
	let resolve = void 0;
	let resolve2 = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}<button${_attr("disabled", true)} class=settle2>settle inner</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "a", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope4_id, "a4");
		_unfilled_if($scope0_reason, 3) && $cg__input_fail && _patch_subscribe($scope4_id, "a5");
		_patch_render($scope4_id, "a6", ((_filled_guard($scope0_reason, 2) ? " ^h" : "") + (_filled_guard($scope0_reason, 3) ? " ^i" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope4_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Cn: $wi__input_label && 2
		}), $cg__input_label && "a4", $wg__input_label__OR__input_fail), $cg__input_fail && "a5", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope4_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 2)}:${_text_mark($scope2_id, "b", x, 2)}</i>`);
			_await($scope2_id, "c", p2, (y) => {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", input.label, $wg__input_label, $scope0_reason, 2)}:${_text_mark($scope3_id, "b", y, 2)}</b>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a0", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, { Cn: $wi__input_label && 1 }), $cg__input_label && "a0");
			}, 1, 1);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a1", $cg__input_label);
			_subscribe($p__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a1"), "a2");
		}, 1, 1);
		_subscribe($p2__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a3", 0);
		_resume_branch($scope1_id);
	}, 0, "a7");
	_script($scope0_id, "a8");
	$fg__input_promise && _patch_let($scope0_id, "a10", p);
	$fg__input_promise && _patch_let($scope0_id, "a11", p2);
	_patch_let($scope0_id, "a12", resolve);
	_patch_let($scope0_id, "a13", resolve2);
	_scope($scope0_id, {
		h: input.label,
		i: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		j: p,
		k: p2,
		l: resolve,
		m: resolve2,
		n: $wi__input_label && $input_label__closures,
		q: $p__closures,
		p: $p2__closures,
		o: _write_if($scope0_reason, 3) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a9", "h"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xi", input.fail, !_server_guard($scope0_reason, 3)));
}, 1);
