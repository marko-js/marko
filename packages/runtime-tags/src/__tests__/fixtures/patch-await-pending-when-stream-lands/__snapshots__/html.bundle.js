// template.marko
const $setup = [[[
	"Tc",
	"a7",
	"",
	"a3"
]], ["a4"]];
_shells({
	a6: "a6 a1;D%c%c%;<div id=done><!> <!> <!></div>",
	a7: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $count__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (value) => {
			const $scope2_id = _scope_id();
			_html(`<div id=done>${_text_mark($scope2_id, "a", input.msg, _write_guard($scope0_reason, 1), $scope0_reason, 1)} ${_text_mark($scope2_id, "b", value, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)} ${_text_mark($scope2_id, "c", count, 2)}</div>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a0", $cg__input_msg);
			_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_msg__closures, _scope($scope2_id, {}), $cg__input_msg && "a0"), "a1");
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a2", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a2", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a3");
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, {
		h: count,
		j: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_msg__closures,
		k: $count__closures,
		i: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_promise__closures
	});
}, 1);
