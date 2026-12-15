// template.marko
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a2: "a2",
	a5: "a5;D%c%;<p><!>:<!></p>",
	a3: [[[["Pa", "a5"], "a1"]], ";b%;<!><!><!>"],
	a: [$setup, ";b%bD ;<!><!><b> </b>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	_try($scope0_id, "a", () => {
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
	}, void 0, (err) => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<em>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</em>`);
		_scope($scope3_id, {});
	}, 0, "a2", "a3");
	_html(`<b>${_text_mark($scope0_id, "b", input.label, $wg__input_label, $scope0_reason, 1)}</b>`);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a4", p);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_label__closures,
		i: $p__closures
	});
}, 1);
