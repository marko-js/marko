// template.marko
const $setup = [[[
	"Tb",
	"a3",
	"a2"
], [
	"Td",
	"a6",
	"a5"
]], ["a7"]];
_shells({
	a9: "a9;D ;<s> </s>",
	a5: "a5",
	a2: "a2",
	a6: [[[["Pa", "a9"]]], ";b%;<!><!><!>"],
	a10: "a10;D%c%;<p><!>:<!></p>",
	a3: [[[["Pa", "a10"], "a1"]], ";b%;<!><!><!>"],
	a: [$setup, "; b%bD l%;<button>fail</button><!><b> </b><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	_html(`<button>fail</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", x)}:${_text_mark($scope2_id, "b", input.label, $wg__input_label * 2, $scope0_reason, 1)}</p>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a0");
		}, 1, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1", 0);
		_resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<em>caught</em>");
	}, 0, "a2", "a3");
	_html(`<b>${_text_mark($scope0_id, "c", input.label, $wg__input_label, $scope0_reason, 1)}</b>`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_await($scope3_id, "a", input.promise, (x) => {
			const $scope6_id = _scope_id();
			_html(`<s>${_text_mark($scope6_id, "a", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</s>`);
			_scope($scope6_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "a4", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a4", 0);
		$wi__input_promise && _resume_branch($scope3_id);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<i>server caught</i>");
	}, 0, "a5", "a6");
	_script($scope0_id, "a7");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a8", p);
	_scope($scope0_id, {
		k: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_label__closures,
		l: $p__closures,
		j: $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures
	});
}, 1);
