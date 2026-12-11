// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Td",
	"a17",
	"a3"
], [
	"Te",
	"a15",
	"a8"
]], ["a9"]];
_shells({
	a15: "a15;D ;<p> </p>",
	a16: "a16;D%c%;<b><!>:<!></b>",
	a8: [[[["Pa", "a16"], "a6"]]],
	a17: "a17;D ;<p> </p>",
	a18: "a18;D%c%;<i><!>:<!></i>",
	a3: [[[["Pa", "a18"], "a1"]]],
	a: [$setup, "; b b b%b%;<button class=open>pend</button><button class=settle-a>settle a</button><button class=settle-b>settle b</button><!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_failA = _client_guard($scope0_reason, 2), $wg__input_failA = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_failB = _client_guard($scope0_reason, 3), $wg__input_failB = _write_guard($scope0_reason, 3), $fg__input_promise = _filled_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_failA = _write_if($scope0_reason, 2), $wi__input_failB = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $pa__closures = /* @__PURE__ */ new Set();
	const $input_failA__closures = /* @__PURE__ */ new Set();
	const $pb__closures = /* @__PURE__ */ new Set();
	const $input_failB__closures = /* @__PURE__ */ new Set();
	let pa = input.promise;
	let pb = input.promise;
	let resolveA = void 0;
	let resolveB = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle-a>settle a</button>${_el_mark($scope0_id, "b")}<button${_attr("disabled", true)} class=settle-b>settle b</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a2", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_failA__closures, _scope($scope3_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }), $cg__input_failA && "a2", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope3_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", pa, (x) => {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}:${_text_mark($scope2_id, "b", x, 2)}</i>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a0");
		}, 1, 1);
		_subscribe($pa__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1", 0);
		_resume_branch($scope1_id);
	}, 0, "a3");
	_try($scope0_id, "e", () => {
		_scope_reason();
		const $scope6_id = _scope_id();
		_html(`<p>${_text_mark($scope6_id, "a", input.failB ? boom("b") : "ok", $wg__input_failB, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope6_id, "a7", $cg__input_failB);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_failB__closures, _scope($scope6_id, { _: $wi__input_failB && _scope_with_id($scope0_id) }), $cg__input_failB && "a7", $wg__input_failB);
		$wg__input_failB || _resume_branch($scope6_id);
	}, void 0, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_await($scope4_id, "a", pb, (y) => {
			const $scope5_id = _scope_id();
			_html(`<b>${_text_mark($scope5_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}:${_text_mark($scope5_id, "b", y, 2)}</b>`);
			_script($scope5_id, "a4", 1, _filled_guard($scope0_reason, 1));
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope5_id, "a5", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope5_id, { Cp: $wi__input_label && 1 }), $cg__input_label && "a5");
		}, 1, 1);
		_subscribe($pb__closures, _scope($scope4_id, { _: _scope_with_id($scope0_id) }), "a6", 0);
		_resume_branch($scope4_id);
	}, 0, "a8");
	_script($scope0_id, "a9");
	$fg__input_promise && _patch_let($scope0_id, "a11", pa);
	$fg__input_promise && _patch_let($scope0_id, "a12", pb);
	_patch_let($scope0_id, "a13", resolveA);
	_patch_let($scope0_id, "a14", resolveB);
	_scope($scope0_id, {
		i: input.label,
		l: pa,
		m: pb,
		n: resolveA,
		o: resolveB,
		p: $wi__input_label && $input_label__closures,
		s: $pa__closures,
		q: $wi__input_failA && _unfilled_if($scope0_reason, 2) && $input_failA__closures,
		t: $pb__closures,
		r: $wi__input_failB && _unfilled_if($scope0_reason, 3) && $input_failB__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xi", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a10", "i");
}, 1);
