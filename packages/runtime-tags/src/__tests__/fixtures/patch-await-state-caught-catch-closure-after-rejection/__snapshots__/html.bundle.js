// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Td",
	"a2",
	"a4"
]], ["a11"]];
_shells({
	a2: "a2;D ;<p> </p>",
	a3: "a3 !a5;D%c%;<b><!>:<!></b>",
	a4: [[[["Pa", "a3"], "a7"]]],
	a: [$setup, "; b b%b%;<button class=open>pend</button><button class=settle>settle</button><!><!><!>"],
	a1: "a1 !;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 4), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.reject) {
			const $scope4_id = _scope_id();
			let open = true;
			_if(() => {
				{
					const $scope5_id = _scope_id();
					_html(`<p>${_escape(boom("client"))}</p>`);
					_scope($scope5_id, {});
					return 0;
				}
			}, $scope4_id, "a", 1, 1, 0, 0, 1);
			_patch_let($scope4_id, "a0", open);
			_scope($scope4_id, {});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a1"], $scope0_reason, 2);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope3_id, "a8");
		_unfilled_if($scope0_reason, 4) && $cg__input_fail && _patch_subscribe($scope3_id, "a9");
		_patch_render($scope3_id, "a10", ((_filled_guard($scope0_reason, 3) ? " ^i" : "") + (_filled_guard($scope0_reason, 4) ? " ^j" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Cm: $wi__input_label && 1
		}), $cg__input_label && "a8", $wg__input_label__OR__input_fail), $cg__input_fail && "a9", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", input.label, _write_guard($scope0_reason, 3), $scope0_reason, 3)}:${_text_mark($scope2_id, "b", x, 2)}</b>`);
			_script($scope2_id, "a5");
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a6", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a6");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a7", 0);
		_resume_branch($scope1_id);
	}, 0, "a4");
	_script($scope0_id, "a11");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a13", p);
	_patch_let($scope0_id, "a14", resolve);
	_scope($scope0_id, {
		i: input.label,
		j: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		k: p,
		l: resolve,
		m: $wi__input_label && $input_label__closures,
		o: $p__closures,
		n: _write_if($scope0_reason, 4) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xi", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a12", "i"), _filled_guard($scope0_reason, 4) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xj", input.fail, !_server_guard($scope0_reason, 4)));
}, 1);
