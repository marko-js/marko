// template.marko
const p = Promise.resolve("v");
const $setup = [[[
	"Pa",
	"a3",
	"1"
]]];
_shells({
	a3: "a3,",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_n__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", p, (v) => {
		const $scope1_id = _scope_id(), $fg__input_n = _filled_guard($scope0_reason, 0);
		const twice = input.n * 2;
		$fg__input_n && _patch_write($scope1_id, "xc", twice, !_server_guard($scope0_reason, 0));
		_patch_write($scope1_id, "wb", v, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", $cg__input_n);
		_script($scope1_id, "a0", 0, $fg__input_n, $fg__input_n && "c", "a2", $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope1_id, {
			b: v,
			c: twice
		}), $cg__input_n && "a1", 0);
		_resume_branch($scope1_id);
	}, 1, 0, 1, 0, 0, 0, 1);
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_n__closures });
}, 1);
