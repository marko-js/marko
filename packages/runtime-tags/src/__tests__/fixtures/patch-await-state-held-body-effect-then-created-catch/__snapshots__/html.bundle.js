// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a16",
	"a6"
], [
	"Td",
	"a15",
	"a10"
]], ["a11"]];
_shells({
	a15: "a15;D ;<p> </p>",
	a10: "a10",
	a16: "a16;D ;<p> </p>",
	a17: "a17;D%c%;<i><!>:<!></i>",
	a6: [[[["Pa", "a17"], "a2"]]],
	a: [$setup, "; b b%b%;<button class=open>pend</button><button class=settle>settle</button><!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label__OR__input_failA = _write_guard($scope0_reason, 0), $cg__input_failA = _client_guard($scope0_reason, 3), $wg__input_label = _write_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 2), $cg__input_failB = _client_guard($scope0_reason, 4), $wg__input_failB = _write_guard($scope0_reason, 4), $ui__input_label__OR__input_failA = _unfilled_if($scope0_reason, 0), $wi__input_failB = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_failA__closures = /* @__PURE__ */ new Set();
	const $input_failB__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.failA ? boom("a") : input.label, $wg__input_label__OR__input_failA, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope3_id, "a3");
		_unfilled_if($scope0_reason, 3) && $cg__input_failA && _patch_subscribe($scope3_id, "a4");
		_patch_render($scope3_id, "a5", ((_filled_guard($scope0_reason, 2) ? " ^h" : "") + (_filled_guard($scope0_reason, 3) ? " ^i" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_failA__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Cm: $wi__input_label && 1
		}), $cg__input_label && "a3", $wg__input_label__OR__input_failA), $cg__input_failA && "a4", $wg__input_label__OR__input_failA);
		$wg__input_label__OR__input_failA || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 2)}:${_text_mark($scope2_id, "b", x, 2)}</i>`);
			_script($scope2_id, "a0", 1, _filled_guard($scope0_reason, 2));
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a1", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a1");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", 0);
		_resume_branch($scope1_id);
	}, 0, "a6");
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html(`<p>${_text_mark($scope5_id, "a", input.failB ? boom("b") : "ok", $wg__input_failB, $scope0_reason, 4)}</p>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope5_id, "a9", $cg__input_failB);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_failB__closures, _scope($scope5_id, { _: $wi__input_failB && _scope_with_id($scope0_id) }), $cg__input_failB && "a9", $wg__input_failB);
		$wg__input_failB || _resume_branch($scope5_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<b>${_text_mark($scope4_id, "a", input.label, $wg__input_label, $scope0_reason, 2)}</b>`);
		_script($scope4_id, "a7", $wg__input_label, _filled_guard($scope0_reason, 2));
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope4_id, "a8", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope4_id, {
			_: _scope_with_id($scope0_id),
			Cm: $wi__input_label && 2
		}), $cg__input_label && "a8", $wg__input_label);
		$wg__input_label || _resume_branch($scope4_id);
	}, 0, "a10");
	_script($scope0_id, "a11");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a13", p);
	_patch_let($scope0_id, "a14", resolve);
	_scope($scope0_id, {
		h: input.label,
		i: $wi__input_label && $ui__input_label__OR__input_failA && input.failA,
		k: p,
		l: resolve,
		m: $wi__input_label && $input_label__closures,
		p: $p__closures,
		n: _write_if($scope0_reason, 3) && $ui__input_label__OR__input_failA && $input_failA__closures,
		o: $wi__input_failB && _unfilled_if($scope0_reason, 4) && $input_failB__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a12", "h"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xi", input.failA, !_server_guard($scope0_reason, 3)));
}, 1);
