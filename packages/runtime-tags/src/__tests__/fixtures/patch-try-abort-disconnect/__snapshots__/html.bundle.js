// template.marko
const $setup = [[[
	"Tc",
	"a5",
	"a3",
	"a2"
]], ["a0"]];
_shells({
	a6: "a6;Db%;<p>A:<!></p>",
	a3: "a3",
	a5: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.a, (v) => {
			const $scope4_id = _scope_id();
			_html(`<p>A:${_text_mark($scope4_id, "a", v, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</p>`);
			_scope($scope4_id, {});
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", 1);
		$wi__input_a && _subscribe(_unfilled_if($scope0_reason, 0) && $input_a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a1", 0);
		$wi__input_a && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>wait</em>");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("caught-a");
	}, "a2", "a3", "a5");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a4", n);
	_scope($scope0_id, {
		g: n,
		h: $wi__input_a && _unfilled_if($scope0_reason, 0) && $input_a__closures
	});
}, 1);
